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
exports.ApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
const client_1 = require("../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let ApplicationsService = class ApplicationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        const competition = await this.prisma.competition.findUnique({
            where: { id: dto.competitionId },
            include: { disciplines: true, classes: true },
        });
        if (!competition) {
            throw new common_1.NotFoundException('Соревнование не найдено');
        }
        const now = new Date();
        if (competition.status !== client_1.CompetitionStatus.REGISTRATION_OPEN ||
            now < competition.registrationStartsAt ||
            now > competition.registrationEndsAt) {
            throw new common_1.BadRequestException('Регистрация на это соревнование закрыта');
        }
        if (!competition.disciplines.some((item) => item.id === dto.disciplineId)) {
            throw new common_1.BadRequestException('Выбранная дисциплина не относится к соревнованию');
        }
        if (!competition.classes.some((item) => item.id === dto.classId)) {
            throw new common_1.BadRequestException('Выбранный класс не относится к соревнованию');
        }
        const baseCoefficient = dto.massKg / dto.powerHp;
        const engineModifier = dto.engineModified ? Number(competition.engineModifier) : 1;
        const suspensionModifier = dto.suspensionModified ? Number(competition.suspensionModifier) : 1;
        const finalCoefficient = baseCoefficient / engineModifier / suspensionModifier;
        const publicNumber = `AS26-${(0, node_crypto_1.randomBytes)(3).toString('hex').toUpperCase()}`;
        const application = await this.prisma.application.create({
            data: {
                ...dto,
                publicNumber,
                baseCoefficient: Number(baseCoefficient.toFixed(2)),
                finalCoefficient: Number(finalCoefficient.toFixed(2)),
                coefficientDetails: {
                    formula: '(massKg / powerHp) / engineModifier / suspensionModifier',
                    massKg: dto.massKg,
                    powerHp: dto.powerHp,
                    engineModifier,
                    suspensionModifier,
                    ruleStatus: 'Демонстрационная формула — должна быть сверена с официальным регламентом',
                },
            },
            select: {
                publicNumber: true,
                status: true,
                baseCoefficient: true,
                finalCoefficient: true,
                createdAt: true,
            },
        });
        return {
            ...application,
            baseCoefficient: Number(application.baseCoefficient),
            finalCoefficient: Number(application.finalCoefficient),
        };
    }
    async getStatus(publicNumber) {
        const application = await this.prisma.application.findUnique({
            where: { publicNumber },
            select: {
                publicNumber: true,
                status: true,
                adminComment: true,
                assignedStartNumber: true,
                finalCoefficient: true,
                competition: { select: { title: true, startsAt: true } },
                createdAt: true,
                updatedAt: true,
            },
        });
        if (!application) {
            throw new common_1.NotFoundException('Заявка не найдена');
        }
        return {
            ...application,
            finalCoefficient: Number(application.finalCoefficient),
        };
    }
};
exports.ApplicationsService = ApplicationsService;
exports.ApplicationsService = ApplicationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ApplicationsService);
//# sourceMappingURL=applications.service.js.map