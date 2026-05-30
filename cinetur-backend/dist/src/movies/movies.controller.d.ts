import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
export declare class MoviesController {
    private readonly moviesService;
    constructor(moviesService: MoviesService);
    findAll(search?: string): import(".prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    findOne(id: string): Promise<{
        sessions: ({
            room: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                capacity: number;
                type: string;
                isActive: boolean;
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
        })[];
    } & {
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
    }>;
    create(dto: CreateMovieDto): import(".prisma/client").Prisma.Prisma__MovieClient<{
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: string, dto: UpdateMovieDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
}
