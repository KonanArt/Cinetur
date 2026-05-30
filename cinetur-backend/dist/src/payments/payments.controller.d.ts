import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    process(dto: CreatePaymentDto, req: any): Promise<{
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
