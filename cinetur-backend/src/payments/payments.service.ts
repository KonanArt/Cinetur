// src/payments/payments.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async processPayment(dto: CreatePaymentDto, userId: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: dto.ticketId },
      include: { payment: true },
    });

    if (!ticket) throw new NotFoundException('Ingresso não encontrado');
    if (ticket.userId !== userId) throw new BadRequestException('Acesso negado');
    if (ticket.status === 'CONFIRMED') throw new BadRequestException('Ingresso já pago');
    if (ticket.paymentId) throw new BadRequestException('Pagamento já processado');

    // Simulate payment processing (academic purposes)
    const approved = dto.method !== 'CASH' ? Math.random() > 0.05 : true; // 95% approval rate

    const payment = await this.prisma.payment.create({
      data: {
        amount: ticket.totalAmount,
        method: dto.method,
        status: approved ? 'APPROVED' : 'DECLINED',
        transactionId: approved ? `TXN-${Date.now()}` : undefined,
      },
    });

    if (approved) {
      await this.prisma.ticket.update({
        where: { id: dto.ticketId },
        data: { status: 'CONFIRMED', paymentId: payment.id },
      });
    }

    return {
      payment,
      ticket: { id: ticket.id, status: approved ? 'CONFIRMED' : 'PENDING' },
      message: approved ? 'Pagamento aprovado! Seu ingresso foi confirmado.' : 'Pagamento recusado. Tente novamente.',
    };
  }

  async findByTicket(ticketId: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketId },
      include: { payment: true },
    });
    if (!ticket?.payment) throw new NotFoundException('Pagamento não encontrado');
    return ticket.payment;
  }
}
