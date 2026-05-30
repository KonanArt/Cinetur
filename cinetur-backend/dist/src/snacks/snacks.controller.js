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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SnacksController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const snacks_service_1 = require("./snacks.service");
const create_snack_dto_1 = require("./dto/create-snack.dto");
const update_snack_dto_1 = require("./dto/update-snack.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
let SnacksController = class SnacksController {
    constructor(snacksService) {
        this.snacksService = snacksService;
    }
    findAll(category) {
        return this.snacksService.findAll(category);
    }
    findOne(id) {
        return this.snacksService.findOne(id);
    }
    create(dto) {
        return this.snacksService.create(dto);
    }
    update(id, dto) {
        return this.snacksService.update(id, dto);
    }
    remove(id) {
        return this.snacksService.remove(id);
    }
};
exports.SnacksController = SnacksController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar itens do cardápio' }),
    __param(0, (0, common_1.Query)('category')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SnacksController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SnacksController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_snack_dto_1.CreateSnackDto]),
    __metadata("design:returntype", void 0)
], SnacksController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_snack_dto_1.UpdateSnackDto]),
    __metadata("design:returntype", void 0)
], SnacksController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SnacksController.prototype, "remove", null);
exports.SnacksController = SnacksController = __decorate([
    (0, swagger_1.ApiTags)('Snacks'),
    (0, common_1.Controller)('snacks'),
    __metadata("design:paramtypes", [snacks_service_1.SnacksService])
], SnacksController);
//# sourceMappingURL=snacks.controller.js.map