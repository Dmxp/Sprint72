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
exports.CompetitionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CompetitionsService = class CompetitionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        const competitions = await this.prisma.competition.findMany({
            orderBy: { startsAt: 'desc' },
            include: {
                _count: { select: { applications: true } },
            },
        });
        return competitions.map((competition) => ({
            ...competition,
            engineModifier: Number(competition.engineModifier),
            suspensionModifier: Number(competition.suspensionModifier),
        }));
    }
    async findBySlug(slug) {
        const competition = await this.prisma.competition.findUnique({
            where: { slug },
            include: {
                disciplines: { orderBy: { name: 'asc' } },
                classes: { orderBy: { sortOrder: 'asc' } },
                applications: {
                    where: { isPublic: true },
                    orderBy: [{ competitionClass: { sortOrder: 'asc' } }, { createdAt: 'asc' }],
                    select: {
                        id: true,
                        publicNumber: true,
                        firstName: true,
                        lastName: true,
                        city: true,
                        vehicleMake: true,
                        vehicleModel: true,
                        tireBrand: true,
                        tireModel: true,
                        tireTreadwear: true,
                        finalCoefficient: true,
                        assignedStartNumber: true,
                        status: true,
                        competitionClass: { select: { id: true, name: true, code: true } },
                    },
                },
            },
        });
        if (!competition) {
            throw new common_1.NotFoundException('Соревнование не найдено');
        }
        return {
            ...competition,
            engineModifier: Number(competition.engineModifier),
            suspensionModifier: Number(competition.suspensionModifier),
            applications: competition.applications.map((application) => ({
                ...application,
                finalCoefficient: Number(application.finalCoefficient),
            })),
        };
    }
};
exports.CompetitionsService = CompetitionsService;
exports.CompetitionsService = CompetitionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CompetitionsService);
//# sourceMappingURL=competitions.service.js.map