// src/tickets/tickets.controller.ts
import { Controller, Get, Post, Body, Param, Patch, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Tickets')
@Controller('tickets')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  @ApiOperation({ summary: 'Listar meus ingressos' })
  findAll(@Request() req: any) {
    return this.ticketsService.findAllByUser(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalhes do ingresso / comprovante' })
  findOne(@Param('id') id: string, @Request() req: any) {
    return this.ticketsService.findOne(id, req.user.userId);
  }

  @Post()
  @ApiOperation({ summary: 'Comprar ingresso (escolher sessão + assentos + lanches)' })
  create(@Body() dto: CreateTicketDto, @Request() req: any) {
    return this.ticketsService.create(req.user.userId, dto);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancelar ingresso' })
  cancel(@Param('id') id: string, @Request() req: any) {
    return this.ticketsService.cancel(id, req.user.userId);
  }
}
