import { SessionsService } from './sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';
export declare class SessionsController {
    private readonly sessionsService;
    constructor(sessionsService: SessionsService);
    findAll(movieId?: string, date?: string): import(".prisma/client").Prisma.PrismaPromise<({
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
    })[]>;
    findOne(id: string): Promise<{
        room: {
            seats: ({
                reservations: ({
                    ticket: {
                        id: string;
                        createdAt: Date;
                        updatedAt: Date;
                        sessionId: string;
                        userId: string;
                        paymentId: string | null;
                        totalAmount: number;
                        status: string;
                        qrCode: string | null;
                    };
                } & {
                    id: string;
                    sessionId: string;
                    seatId: string;
                    ticketId: string | null;
                })[];
            } & {
                number: number;
                id: string;
                type: string;
                row: string;
                roomId: string;
            })[];
        } & {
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
    }>;
    getSeats(id: string): Promise<any[]>;
    create(dto: CreateSessionDto): import(".prisma/client").Prisma.Prisma__SessionClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateSessionDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        roomId: string;
        dateTime: Date;
        language: string;
        price: number;
        movieId: string;
    }>;
}
