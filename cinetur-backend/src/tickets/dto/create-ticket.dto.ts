// src/tickets/dto/create-ticket.dto.ts
import { IsString, IsArray, IsOptional, ValidateNested, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class SnackItemDto {
  @ApiProperty() @IsString() snackId: string;
  @ApiProperty() @IsInt() @Min(1) quantity: number;
}

export class CreateTicketDto {
  @ApiProperty() @IsString() sessionId: string;
  @ApiProperty({ type: [String] }) @IsArray() seatIds: string[];

  @ApiProperty({ type: [SnackItemDto], required: false })
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => SnackItemDto)
  snacks?: SnackItemDto[];
}
