// src/sessions/sessions.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';

@Injectable()
export class SessionsService {
  constructor(private prisma: PrismaService) {}

  findAll(movieId?: string, date?: string) {
    const where: any = { isActive: true };
    if (movieId) where.movieId = movieId;
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      where.dateTime = { gte: start, lt: end };
    } else {
      where.dateTime = { gte: new Date() };
    }
    return this.prisma.session.findMany({
      where,
      include: { movie: true, room: true },
      orderBy: { dateTime: 'asc' },
    });
  }

  async findOne(id: string) {
    const session = await this.prisma.session.findUnique({
      where: { id },
      include: {
        movie: true,
        room: {
          include: {
            seats: {
              include: {
                reservations: {
                  where: { sessionId: id },
                  include: { ticket: true },
                },
              },
            },
          },
        },
      },
    });
    if (!session) throw new NotFoundException('Sessão não encontrada');
    return session;
  }

  async getAvailableSeats(id: string) {
    const session = await this.findOne(id);
    const reservedSeatIds = session.room.seats
      .flatMap((s: any) => s.reservations)
      .filter((r: any) => r.ticket?.status !== 'CANCELLED')
      .map((r: any) => r.seatId);

    return session.room.seats.map((seat: any) => ({
      ...seat,
      reservations: undefined,
      isAvailable: !reservedSeatIds.includes(seat.id),
    }));
  }

  create(dto: CreateSessionDto) {
    return this.prisma.session.create({
      data: dto,
      include: { movie: true, room: true },
    });
  }

  async update(id: string, dto: UpdateSessionDto) {
    await this.findOne(id);
    return this.prisma.session.update({
      where: { id },
      data: dto,
      include: { movie: true, room: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.session.update({ where: { id }, data: { isActive: false } });
  }
}
