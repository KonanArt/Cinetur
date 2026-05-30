import { PrismaService } from '../prisma/prisma.service';
import { CreateSeatDto } from './dto/create-seat.dto';
import { UpdateSeatDto } from './dto/update-seat.dto';
export declare class SeatsService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findAllRooms(): import(".prisma/client").Prisma.PrismaPromise<({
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
    createRoom(data: {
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
    updateRoom(id: string, data: any): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        capacity: number;
        type: string;
        isActive: boolean;
    }>;
}
