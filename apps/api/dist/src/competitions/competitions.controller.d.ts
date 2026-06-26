import { CompetitionsService } from './competitions.service';
export declare class CompetitionsController {
    private readonly competitionsService;
    constructor(competitionsService: CompetitionsService);
    findAll(): Promise<{
        engineModifier: number;
        suspensionModifier: number;
        _count: {
            applications: number;
        };
        id: string;
        slug: string;
        shortName: string;
        title: string;
        description: string | null;
        city: string;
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
            id: string;
            city: string;
            status: import("../generated/prisma/enums").ApplicationStatus;
            publicNumber: string;
            lastName: string;
            firstName: string;
            assignedStartNumber: number | null;
            vehicleMake: string;
            vehicleModel: string;
            tireBrand: string;
            tireModel: string;
            tireTreadwear: number | null;
            competitionClass: {
                id: string;
                name: string;
                code: string;
            };
        }[];
        disciplines: {
            id: string;
            slug: string;
            competitionId: string;
            name: string;
        }[];
        classes: {
            id: string;
            description: string | null;
            competitionId: string;
            name: string;
            code: string;
            sortOrder: number;
        }[];
        id: string;
        slug: string;
        shortName: string;
        title: string;
        description: string | null;
        city: string;
        venue: string | null;
        startsAt: Date;
        registrationStartsAt: Date;
        registrationEndsAt: Date;
        status: import("../generated/prisma/enums").CompetitionStatus;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
