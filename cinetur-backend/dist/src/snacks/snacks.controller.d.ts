import { SnacksService } from './snacks.service';
import { CreateSnackDto } from './dto/create-snack.dto';
import { UpdateSnackDto } from './dto/update-snack.dto';
export declare class SnacksController {
    private readonly snacksService;
    constructor(snacksService: SnacksService);
    findAll(category?: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        price: number;
        description: string | null;
        imageUrl: string | null;
        category: string;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        price: number;
        description: string | null;
        imageUrl: string | null;
        category: string;
    }>;
    create(dto: CreateSnackDto): import(".prisma/client").Prisma.Prisma__SnackClient<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        price: number;
        description: string | null;
        imageUrl: string | null;
        category: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateSnackDto): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        price: number;
        description: string | null;
        imageUrl: string | null;
        category: string;
    }>;
    remove(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        price: number;
        description: string | null;
        imageUrl: string | null;
        category: string;
    }>;
}
