import { ApplicationStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';
export declare class ApplicationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateApplicationDto): Promise<{
        baseCoefficient: number;
        finalCoefficient: number;
        publicNumber: string;
        status: ApplicationStatus;
        createdAt: Date;
    }>;
    getAdminOverview(): Promise<{
        stats: {
            total: number;
            submitted: number;
            underReview: number;
            approved: number;
            rejected: number;
            published: number;
            currentCompetitions: number;
        };
        applications: {
            baseCoefficient: number;
            finalCoefficient: number;
            id: string;
            publicNumber: string;
            lastName: string;
            firstName: string;
            middleName: string | null;
            city: string;
            phone: string;
            email: string;
            requestedStartNumber: number | null;
            assignedStartNumber: number | null;
            vehicleMake: string;
            vehicleModel: string;
            vehicleNumber: string | null;
            drivetrain: import("../generated/prisma/enums").Drivetrain;
            powerHp: number;
            massKg: number;
            tireBrand: string;
            tireModel: string;
            tireTreadwear: number | null;
            engineModified: boolean;
            suspensionModified: boolean;
            status: ApplicationStatus;
            adminComment: string | null;
            isPublic: boolean;
            createdAt: Date;
            updatedAt: Date;
            competition: {
                id: string;
                slug: string;
                shortName: string;
                title: string;
            };
            competitionClass: {
                id: string;
                name: string;
                code: string;
            };
        }[];
    }>;
    getStatus(publicNumber: string): Promise<{
        finalCoefficient: number;
        publicNumber: string;
        assignedStartNumber: number | null;
        status: ApplicationStatus;
        adminComment: string | null;
        createdAt: Date;
        updatedAt: Date;
        competition: {
            title: string;
            startsAt: Date;
        };
    }>;
}
