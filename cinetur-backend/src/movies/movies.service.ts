// src/movies/movies.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  findAll(search?: string) {
    return this.prisma.movie.findMany({
      where: {
        isActive: true,
        ...(search ? { title: { contains: search } } : {}),
      },
      orderBy: { title: 'asc' },
    });
  }

  async findOne(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: {
        sessions: {
          where: { isActive: true, dateTime: { gte: new Date() } },
          include: { room: true },
          orderBy: { dateTime: 'asc' },
        },
      },
    });
    if (!movie) throw new NotFoundException('Filme não encontrado');
    return movie;
  }

  create(dto: CreateMovieDto) {
    return this.prisma.movie.create({ data: dto });
  }

  async update(id: string, dto: UpdateMovieDto) {
    await this.findOne(id);
    return this.prisma.movie.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.movie.update({ where: { id }, data: { isActive: false } });
  }
}
