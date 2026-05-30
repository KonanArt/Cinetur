// src/payments/dto/create-payment.dto.ts
import { IsString, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
  @ApiProperty() @IsString() ticketId: string;

  @ApiProperty({ enum: ['CREDIT_CARD', 'DEBIT_CARD', 'PIX', 'CASH'] })
  @IsString()
  @IsIn(['CREDIT_CARD', 'DEBIT_CARD', 'PIX', 'CASH'])
  method: string;
}
