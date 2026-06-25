import { Drivetrain, Gender } from '../../generated/prisma/client';
export declare class CreateApplicationDto {
    competitionId: string;
    disciplineId: string;
    classId: string;
    lastName: string;
    firstName: string;
    middleName?: string;
    gender?: Gender;
    city: string;
    phone: string;
    email: string;
    requestedStartNumber?: number;
    vehicleMake: string;
    vehicleModel: string;
    vehicleNumber?: string;
    drivetrain: Drivetrain;
    powerHp: number;
    massKg: number;
    tireBrand: string;
    tireModel: string;
    tireTreadwear?: number;
    engineModified: boolean;
    forcedInduction: boolean;
    sportClutch: boolean;
    differentialLock: boolean;
    suspensionModified: boolean;
    modifications?: string;
}
