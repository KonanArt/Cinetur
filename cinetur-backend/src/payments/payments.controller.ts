// src/payments/payments.controller.ts
import { Controller, Post, Body, Get, Param, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Payments')
@Controller('payments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @ApiOperation({ summary: 'Processar pagamento do ingresso' })
  process(@Body() dto: CreatePaymentDto, @Request() req: any) {
    return this.paymentsService.processPayment(dto, req.user.userId);
  }

  @Get('ticket/:ticketId')
  @ApiOperation({ summary: 'Consultar pagamento por ingresso' })
  findByTicket(@Param('ticketId') ticketId: string) {
    return this.paymentsService.findByTicket(ticketId);
  }
}
