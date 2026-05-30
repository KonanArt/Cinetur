// src/seats/dto/create-seat.dto.ts
import { IsString, IsInt, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSeatDto {
  @ApiProperty() @IsString() roomId: string;
  @ApiProperty({ example: 'A' }) @IsString() row: string;
  @ApiProperty({ example: 1 }) @IsInt() @Min(1) number: number;
  @ApiProperty({ enum: ['STANDARD', 'VIP', 'WHEELCHAIR'], required: false })
  @IsString() @IsOptional() type?: string;
}
