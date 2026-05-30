// src/snacks/snacks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSnackDto } from './dto/create-snack.dto';
import { UpdateSnackDto } from './dto/update-snack.dto';

@Injectable()
export class SnacksService {
  constructor(private prisma: PrismaService) {}

  findAll(category?: string) {
    return this.prisma.snack.findMany({
      where: { isActive: true, ...(category ? { category } : {}) },
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    });
  }

  async findOne(id: string) {
    const snack = await this.prisma.snack.findUnique({ where: { id } });
    if (!snack) throw new NotFoundException('Item não encontrado');
    return snack;
  }

  create(dto: CreateSnackDto) {
    return this.prisma.snack.create({ data: dto });
  }

  async update(id: string, dto: UpdateSnackDto) {
    await this.findOne(id);
    return this.prisma.snack.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.snack.update({ where: { id }, data: { isActive: false } });
  }
}
