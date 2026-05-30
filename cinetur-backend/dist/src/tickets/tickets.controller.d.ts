import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
export declare class TicketsController {
    private readonly ticketsService;
    constructor(ticketsService: TicketsService);
    findAll(req: any): Promise<({
        seats: ({
            seat: {
                number: number;
                id: string;
                type: string;
                row: string;
                roomId: string;
            };
        } & {
            id: string;
            sessionId: string;
            seatId: string;
            ticketId: string | null;
        })[];
        session: {
            room: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                capacity: number;
                type: string;
                isActive: boolean;
            };
            movie: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                isActive: boolean;
                title: string;
                synopsis: string;
                duration: number;
                genre: string;
                rating: string;
                posterUrl: string | null;
                trailerUrl: string | null;
                director: string | null;
                cast: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            isActive: boolean;
            roomId: string;
            dateTime: Date;
            language: string;
            price: number;
            movieId: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            amount: number;
            method: string;
            transactionId: string | null;
        };
        snacks: ({
            snack: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                isActive: boolean;
                price: number;
                description: string | null;
                imageUrl: string | null;
                category: string;
            };
        } & {
            id: string;
            snackId: string;
            quantity: number;
            ticketId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        sessionId: string;
        userId: string;
        paymentId: string | null;
        totalAmount: number;
        status: string;
        qrCode: string | null;
    })[]>;
    findOne(id: string, req: any): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
        };
        seats: ({
            seat: {
                number: number;
                id: string;
                type: string;
                row: string;
                roomId: string;
            };
        } & {
            id: string;
            sessionId: string;
            seatId: string;
            ticketId: string | null;
        })[];
        session: {
            room: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                capacity: number;
                type: string;
                isActive: boolean;
            };
            movie: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                isActive: boolean;
                title: string;
                synopsis: string;
                duration: number;
                genre: string;
                rating: string;
                posterUrl: string | null;
                trailerUrl: string | null;
                director: string | null;
                cast: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            isActive: boolean;
            roomId: string;
            dateTime: Date;
            language: string;
            price: number;
            movieId: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            amount: number;
            method: string;
            transactionId: string | null;
        };
        snacks: ({
            snack: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                isActive: boolean;
                price: number;
                description: string | null;
                imageUrl: string | null;
                category: string;
            };
        } & {
            id: string;
            snackId: string;
            quantity: number;
            ticketId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        sessionId: string;
        userId: string;
        paymentId: string | null;
        totalAmount: number;
        status: string;
        qrCode: string | null;
    }>;
    create(dto: CreateTicketDto, req: any): Promise<{
        seats: ({
            seat: {
                number: number;
                id: string;
                type: string;
                row: string;
                roomId: string;
            };
        } & {
            id: string;
            sessionId: string;
            seatId: string;
            ticketId: string | null;
        })[];
        session: {
            room: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                capacity: number;
                type: string;
                isActive: boolean;
            };
            movie: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                isActive: boolean;
                title: string;
                synopsis: string;
                duration: number;
                genre: string;
                rating: string;
                posterUrl: string | null;
                trailerUrl: string | null;
                director: string | null;
                cast: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            isActive: boolean;
            roomId: string;
            dateTime: Date;
            language: string;
            price: number;
            movieId: string;
        };
        snacks: ({
            snack: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                isActive: boolean;
                price: number;
                description: string | null;
                imageUrl: string | null;
                category: string;
            };
        } & {
            id: string;
            snackId: string;
            quantity: number;
            ticketId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        sessionId: string;
        userId: string;
        paymentId: string | null;
        totalAmount: number;
        status: string;
        qrCode: string | null;
    }>;
    cancel(id: string, req: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        sessionId: string;
        userId: string;
        paymentId: string | null;
        totalAmount: number;
        status: string;
        qrCode: string | null;
    }>;
}
