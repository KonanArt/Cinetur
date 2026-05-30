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
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PaymentsService = class PaymentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async processPayment(dto, userId) {
        const ticket = await this.prisma.ticket.findUnique({
            where: { id: dto.ticketId },
            include: { payment: true },
        });
        if (!ticket)
            throw new common_1.NotFoundException('Ingresso não encontrado');
        if (ticket.userId !== userId)
            throw new common_1.BadRequestException('Acesso negado');
        if (ticket.status === 'CONFIRMED')
            throw new common_1.BadRequestException('Ingresso já pago');
        if (ticket.paymentId)
            throw new common_1.BadRequestException('Pagamento já processado');
        const approved = dto.method !== 'CASH' ? Math.random() > 0.05 : true;
        const payment = await this.prisma.payment.create({
            data: {
                amount: ticket.totalAmount,
                method: dto.method,
                status: approved ? 'APPROVED' : 'DECLINED',
                transactionId: approved ? `TXN-${Date.now()}` : undefined,
            },
        });
        if (approved) {
            await this.prisma.ticket.update({
                where: { id: dto.ticketId },
                data: { status: 'CONFIRMED', paymentId: payment.id },
            });
        }
        return {
            payment,
            ticket: { id: ticket.id, status: approved ? 'CONFIRMED' : 'PENDING' },
            message: approved ? 'Pagamento aprovado! Seu ingresso foi confirmado.' : 'Pagamento recusado. Tente novamente.',
        };
    }
    async findByTicket(ticketId) {
        const ticket = await this.prisma.ticket.findUnique({
            where: { id: ticketId },
            include: { payment: true },
        });
        if (!ticket?.payment)
            throw new common_1.NotFoundException('Pagamento não encontrado');
        return ticket.payment;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map