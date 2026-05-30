import { SeatsService } from './seats.service';
import { CreateSeatDto } from './dto/create-seat.dto';
import { UpdateSeatDto } from './dto/update-seat.dto';
export declare class SeatsController {
    private readonly seatsService;
    constructor(seatsService: SeatsService);
    findRooms(): import(".prisma/client").Prisma.PrismaPromise<({
        _count: {
            seats: number;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        capacity: number;
        type: string;
        isActive: boolean;
    })[]>;
    createRoom(dto: {
        name: string;
        capacity: number;
        type?: string;
    }): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        capacity: number;
        type: string;
        isActive: boolean;
    }>;
    updateRoom(id: string, dto: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        capacity: number;
        type: string;
        isActive: boolean;
    }>;
    findByRoom(roomId: string): import(".prisma/client").Prisma.PrismaPromise<{
        number: number;
        id: string;
        type: string;
        row: string;
        roomId: string;
    }[]>;
    findOne(id: string): Promise<{
        number: number;
        id: string;
        type: string;
        row: string;
        roomId: string;
    }>;
    create(dto: CreateSeatDto): import(".prisma/client").Prisma.Prisma__SeatClient<{
        number: number;
        id: string;
        type: string;
        row: string;
        roomId: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateSeatDto): Promise<{
        number: number;
        id: string;
        type: string;
        row: string;
        roomId: string;
    }>;
    remove(id: string): Promise<{
        number: number;
        id: string;
        type: string;
        row: string;
        roomId: string;
    }>;
}
