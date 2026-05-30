// src/movies/dto/create-movie.dto.ts
import { IsString, IsInt, IsOptional, IsBoolean, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMovieDto {
  @ApiProperty({ example: 'Duna: Parte Dois' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Paul Atreides...' })
  @IsString()
  synopsis: string;

  @ApiProperty({ example: 166 })
  @IsInt()
  @Min(1)
  duration: number;

  @ApiProperty({ example: 'Ficção Científica' })
  @IsString()
  genre: string;

  @ApiProperty({ example: '12' })
  @IsString()
  rating: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  posterUrl?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  trailerUrl?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  director?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  cast?: string;
}
