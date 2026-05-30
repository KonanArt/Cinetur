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
exports.TicketsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let TicketsService = class TicketsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAllByUser(userId) {
        return this.prisma.ticket.findMany({
            where: { userId },
            include: {
                session: { include: { movie: true, room: true } },
                seats: { include: { seat: true } },
                snacks: { include: { snack: true } },
                payment: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id, userId) {
        const ticket = await this.prisma.ticket.findUnique({
            where: { id },
            include: {
                session: { include: { movie: true, room: true } },
                seats: { include: { seat: true } },
                snacks: { include: { snack: true } },
                payment: true,
                user: { select: { id: true, name: true, email: true } },
            },
        });
        if (!ticket)
            throw new common_1.NotFoundException('Ingresso não encontrado');
        if (userId && ticket.userId !== userId)
            throw new common_1.BadRequestException('Acesso negado');
        return ticket;
    }
    async create(userId, dto) {
        const conflictingSeats = await this.prisma.seatReservation.findMany({
            where: {
                sessionId: dto.sessionId,
                seatId: { in: dto.seatIds },
                ticket: { status: { not: 'CANCELLED' } },
            },
        });
        if (conflictingSeats.length > 0) {
            throw new common_1.BadRequestException('Um ou mais assentos já estão reservados');
        }
        const session = await this.prisma.session.findUnique({ where: { id: dto.sessionId } });
        if (!session)
            throw new common_1.NotFoundException('Sessão não encontrada');
        let total = session.price * dto.seatIds.length;
        if (dto.snacks?.length) {
            for (const s of dto.snacks) {
                const snack = await this.prisma.snack.findUnique({ where: { id: s.snackId } });
                if (snack)
                    total += snack.price * s.quantity;
            }
        }
        const qrCode = `CINETUR-${Date.now()}-${userId.slice(0, 8).toUpperCase()}`;
        const ticket = await this.prisma.ticket.create({
            data: {
                userId,
                sessionId: dto.sessionId,
                totalAmount: total,
                qrCode,
                seats: {
                    create: dto.seatIds.map((seatId) => ({ sessionId: dto.sessionId, seatId })),
                },
                snacks: dto.snacks?.length
                    ? {
                        create: dto.snacks.map((s) => ({ snackId: s.snackId, quantity: s.quantity })),
                    }
                    : undefined,
            },
            include: {
                session: { include: { movie: true, room: true } },
                seats: { include: { seat: true } },
                snacks: { include: { snack: true } },
            },
        });
        return ticket;
    }
    async cancel(id, userId) {
        const ticket = await this.findOne(id, userId);
        if (ticket.status === 'CANCELLED')
            throw new common_1.BadRequestException('Ingresso já cancelado');
        return this.prisma.ticket.update({
            where: { id },
            data: { status: 'CANCELLED' },
        });
    }
};
exports.TicketsService = TicketsService;
exports.TicketsService = TicketsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TicketsService);
//# sourceMappingURL=tickets.service.js.map