import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
    create(dto: CreateApplicationDto): Promise<{
        baseCoefficient: number;
        finalCoefficient: number;
        status: import("../generated/prisma/enums").ApplicationStatus;
        createdAt: Date;
        publicNumber: string;
    }>;
    getStatus(publicNumber: string): Promise<{
        finalCoefficient: number;
        competition: {
            title: string;
            startsAt: Date;
        };
        status: import("../generated/prisma/enums").ApplicationStatus;
        createdAt: Date;
        updatedAt: Date;
        publicNumber: string;
        assignedStartNumber: number | null;
        adminComment: string | null;
    }>;
}
