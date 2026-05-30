// src/snacks/dto/create-snack.dto.ts
import { IsString, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSnackDto {
  @ApiProperty() @IsString() name: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() description?: string;
  @ApiProperty() @IsNumber() @Min(0) price: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() imageUrl?: string;
  @ApiProperty({ enum: ['FOOD', 'DRINK', 'COMBO'], default: 'FOOD' })
  @IsString() @IsOptional() category?: string;
}
