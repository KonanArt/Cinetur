// src/sessions/dto/create-session.dto.ts
import { IsString, IsNumber, IsDateString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSessionDto {
  @ApiProperty()
  @IsString()
  movieId: string;

  @ApiProperty()
  @IsString()
  roomId: string;

  @ApiProperty({ example: '2024-06-10T20:00:00Z' })
  @IsDateString()
  dateTime: string;

  @ApiProperty({ example: 'DUB', enum: ['DUB', 'LEG'] })
  @IsString()
  @IsOptional()
  language?: string;

  @ApiProperty({ example: 28.0 })
  @IsNumber()
  price: number;
}
