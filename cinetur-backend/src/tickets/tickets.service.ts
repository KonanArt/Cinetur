// src/tickets/tickets.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTicketDto } from './dto/create-ticket.dto';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  async findAllByUser(userId: string) {
    return this.prisma.ticket.findMany({
      where: { userId },
      include: {
        session: { include: { movie: true, room: true } },
        seats: { include: { seat: true } },
        snacks: { include: { snack: true } },
        payment: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId?: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id },
      include: {
        session: { include: { movie: true, room: true } },
        seats: { include: { seat: true } },
        snacks: { include: { snack: true } },
        payment: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });
    if (!ticket) throw new NotFoundException('Ingresso não encontrado');
    if (userId && ticket.userId !== userId) throw new BadRequestException('Acesso negado');
    return ticket;
  }

  async create(userId: string, dto: CreateTicketDto) {
    // Check seats availability
    const conflictingSeats = await this.prisma.seatReservation.findMany({
      where: {
        sessionId: dto.sessionId,
        seatId: { in: dto.seatIds },
        ticket: { status: { not: 'CANCELLED' } },
      },
    });
    if (conflictingSeats.length > 0) {
      throw new BadRequestException('Um ou mais assentos já estão reservados');
    }

    // Calc total
    const session = await this.prisma.session.findUnique({ where: { id: dto.sessionId } });
    if (!session) throw new NotFoundException('Sessão não encontrada');

    let total = session.price * dto.seatIds.length;

    if (dto.snacks?.length) {
      for (const s of dto.snacks) {
        const snack = await this.prisma.snack.findUnique({ where: { id: s.snackId } });
        if (snack) total += snack.price * s.quantity;
      }
    }

    // Generate QR code (simple string for academic purpose)
    const qrCode = `CINETUR-${Date.now()}-${userId.slice(0, 8).toUpperCase()}`;

    const ticket = await this.prisma.ticket.create({
      data: {
        userId,
        sessionId: dto.sessionId,
        totalAmount: total,
        qrCode,
        seats: {
          create: dto.seatIds.map((seatId) => ({ sessionId: dto.sessionId, seatId })),
        },
        snacks: dto.snacks?.length
          ? {
              create: dto.snacks.map((s) => ({ snackId: s.snackId, quantity: s.quantity })),
            }
          : undefined,
      },
      include: {
        session: { include: { movie: true, room: true } },
        seats: { include: { seat: true } },
        snacks: { include: { snack: true } },
      },
    });

    return ticket;
  }

  async cancel(id: string, userId: string) {
    const ticket = await this.findOne(id, userId);
    if (ticket.status === 'CANCELLED') throw new BadRequestException('Ingresso já cancelado');

    return this.prisma.ticket.update({
      where: { id },
      data: { status: 'CANCELLED' },
    });
  }
}
