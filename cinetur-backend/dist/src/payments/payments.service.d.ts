import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
export declare class PaymentsService {
    private prisma;
    constructor(prisma: PrismaService);
    processPayment(dto: CreatePaymentDto, userId: string): Promise<{
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            amount: number;
            method: string;
            transactionId: string | null;
        };
        ticket: {
            id: string;
            status: string;
        };
        message: string;
    }>;
    findByTicket(ticketId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        amount: number;
        method: string;
        transactionId: string | null;
    }>;
}
