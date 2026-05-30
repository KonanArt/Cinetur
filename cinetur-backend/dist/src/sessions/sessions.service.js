"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SessionsService = class SessionsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    findAll(movieId, date) {
        const where = { isActive: true };
        if (movieId)
            where.movieId = movieId;
        if (date) {
            const start = new Date(date);
            const end = new Date(date);
            end.setDate(end.getDate() + 1);
            where.dateTime = { gte: start, lt: end };
        }
        else {
            where.dateTime = { gte: new Date() };
        }
        return this.prisma.session.findMany({
            where,
            include: { movie: true, room: true },
            orderBy: { dateTime: 'asc' },
        });
    }
    async findOne(id) {
        const session = await this.prisma.session.findUnique({
            where: { id },
            include: {
                movie: true,
                room: {
                    include: {
                        seats: {
                            include: {
                                reservations: {
                                    where: { sessionId: id },
                                    include: { ticket: true },
                                },
                            },
                        },
                    },
                },
            },
        });
        if (!session)
            throw new common_1.NotFoundException('Sessão não encontrada');
        return session;
    }
    async getAvailableSeats(id) {
        const session = await this.findOne(id);
        const reservedSeatIds = session.room.seats
            .flatMap((s) => s.reservations)
            .filter((r) => r.ticket?.status !== 'CANCELLED')
            .map((r) => r.seatId);
        return session.room.seats.map((seat) => ({
            ...seat,
            reservations: undefined,
            isAvailable: !reservedSeatIds.includes(seat.id),
        }));
    }
    create(dto) {
        return this.prisma.session.create({
            data: dto,
            include: { movie: true, room: true },
        });
    }
    async update(id, dto) {
        await this.findOne(id);
        return this.prisma.session.update({
            where: { id },
            data: dto,
            include: { movie: true, room: true },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.session.update({ where: { id }, data: { isActive: false } });
    }
};
exports.SessionsService = SessionsService;
exports.SessionsService = SessionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SessionsService);
//# sourceMappingURL=sessions.service.js.map