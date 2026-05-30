// src/seats/seats.controller.ts
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SeatsService } from './seats.service';
import { CreateSeatDto } from './dto/create-seat.dto';
import { UpdateSeatDto } from './dto/update-seat.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Seats & Rooms')
@Controller('seats')
export class SeatsController {
  constructor(private readonly seatsService: SeatsService) {}

  @Get('rooms')
  @ApiOperation({ summary: 'Listar todas as salas' })
  findRooms() {
    return this.seatsService.findAllRooms();
  }

  @Post('rooms')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Criar sala (Admin)' })
  createRoom(@Body() dto: { name: string; capacity: number; type?: string }) {
    return this.seatsService.createRoom(dto);
  }

  @Patch('rooms/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  updateRoom(@Param('id') id: string, @Body() dto: any) {
    return this.seatsService.updateRoom(id, dto);
  }

  @Get('room/:roomId')
  @ApiOperation({ summary: 'Listar assentos de uma sala' })
  findByRoom(@Param('roomId') roomId: string) {
    return this.seatsService.findByRoom(roomId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.seatsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  create(@Body() dto: CreateSeatDto) {
    return this.seatsService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() dto: UpdateSeatDto) {
    return this.seatsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.seatsService.remove(id);
  }
}
