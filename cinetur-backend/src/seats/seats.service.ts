// src/seats/seats.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSeatDto } from './dto/create-seat.dto';
import { UpdateSeatDto } from './dto/update-seat.dto';

@Injectable()
export class SeatsService {
  constructor(private prisma: PrismaService) {}

  findByRoom(roomId: string) {
    return this.prisma.seat.findMany({
      where: { roomId },
      orderBy: [{ row: 'asc' }, { number: 'asc' }],
    });
  }

  async findOne(id: string) {
    const seat = await this.prisma.seat.findUnique({ where: { id } });
    if (!seat) throw new NotFoundException('Assento não encontrado');
    return seat;
  }

  create(dto: CreateSeatDto) {
    return this.prisma.seat.create({ data: dto });
  }

  async update(id: string, dto: UpdateSeatDto) {
    await this.findOne(id);
    return this.prisma.seat.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.seat.delete({ where: { id } });
  }

  findAllRooms() {
    return this.prisma.room.findMany({
      where: { isActive: true },
      include: { _count: { select: { seats: true } } },
    });
  }

  async createRoom(data: { name: string; capacity: number; type?: string }) {
    return this.prisma.room.create({ data });
  }

  async updateRoom(id: string, data: any) {
    return this.prisma.room.update({ where: { id }, data });
  }
}
