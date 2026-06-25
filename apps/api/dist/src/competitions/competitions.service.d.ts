import { PrismaService } from '../prisma/prisma.service';
export declare class CompetitionsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        engineModifier: number;
        suspensionModifier: number;
        _count: {
            applications: number;
        };
        description: string | null;
        title: string;
        city: string;
        id: string;
        slug: string;
        shortName: string;
        venue: string | null;
        startsAt: Date;
        registrationStartsAt: Date;
        registrationEndsAt: Date;
        status: import("../generated/prisma/enums").CompetitionStatus;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findBySlug(slug: string): Promise<{
        engineModifier: number;
        suspensionModifier: number;
        applications: {
            finalCoefficient: number;
            competitionClass: {
                id: string;
                name: string;
                code: string;
            };
            lastName: string;
            firstName: string;
            city: string;
            vehicleMake: string;
            vehicleModel: string;
            tireBrand: string;
            tireModel: string;
            tireTreadwear: number | null;
            id: string;
            status: import("../generated/prisma/enums").ApplicationStatus;
            publicNumber: string;
            assignedStartNumber: number | null;
        }[];
        disciplines: {
            competitionId: string;
            id: string;
            slug: string;
            name: string;
        }[];
        classes: {
            competitionId: string;
            description: string | null;
            id: string;
            name: string;
            code: string;
            sortOrder: number;
        }[];
        description: string | null;
        title: string;
        city: string;
        id: string;
        slug: string;
        shortName: string;
        venue: string | null;
        startsAt: Date;
        registrationStartsAt: Date;
        registrationEndsAt: Date;
        status: import("../generated/prisma/enums").CompetitionStatus;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
