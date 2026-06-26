import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'node:crypto';

import {
  ApplicationStatus,
  CompetitionStatus,
} from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateApplicationDto) {
    const competition =
      await this.prisma.competition.findUnique({
        where: {
          id: dto.competitionId,
        },
        include: {
          disciplines: true,
          classes: true,
        },
      });

    if (!competition) {
      throw new NotFoundException(
        'Соревнование не найдено',
      );
    }

    const now = new Date();

    if (
      competition.status !==
        CompetitionStatus.REGISTRATION_OPEN ||
      now < competition.registrationStartsAt ||
      now > competition.registrationEndsAt
    ) {
      throw new BadRequestException(
        'Регистрация на это соревнование закрыта',
      );
    }

    const disciplineBelongsToCompetition =
      competition.disciplines.some(
        (discipline) =>
          discipline.id === dto.disciplineId,
      );

    if (!disciplineBelongsToCompetition) {
      throw new BadRequestException(
        'Выбранная дисциплина не относится к соревнованию',
      );
    }

    const classBelongsToCompetition =
      competition.classes.some(
        (competitionClass) =>
          competitionClass.id === dto.classId,
      );

    if (!classBelongsToCompetition) {
      throw new BadRequestException(
        'Выбранный класс не относится к соревнованию',
      );
    }

    const baseCoefficient =
      dto.massKg / dto.powerHp;

    const engineModifier = dto.engineModified
      ? Number(competition.engineModifier)
      : 1;

    const suspensionModifier =
      dto.suspensionModified
        ? Number(competition.suspensionModifier)
        : 1;

    const finalCoefficient =
      baseCoefficient /
      engineModifier /
      suspensionModifier;

    const publicNumber = `AS26-${randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    const application =
      await this.prisma.application.create({
        data: {
          ...dto,
          publicNumber,

          baseCoefficient: Number(
            baseCoefficient.toFixed(2),
          ),

          finalCoefficient: Number(
            finalCoefficient.toFixed(2),
          ),

          coefficientDetails: {
            formula:
              '(massKg / powerHp) / engineModifier / suspensionModifier',

            massKg: dto.massKg,
            powerHp: dto.powerHp,
            engineModifier,
            suspensionModifier,

            ruleStatus:
              'Демонстрационная формула — должна быть сверена с официальным регламентом',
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

      baseCoefficient: Number(
        application.baseCoefficient,
      ),

      finalCoefficient: Number(
        application.finalCoefficient,
      ),
    };
  }

  async getAdminOverview() {
    const applications =
      await this.prisma.application.findMany({
        orderBy: {
          createdAt: 'desc',
        },

        select: {
          id: true,
          publicNumber: true,
          status: true,

          firstName: true,
          lastName: true,
          middleName: true,

          city: true,
          phone: true,
          email: true,

          vehicleMake: true,
          vehicleModel: true,
          vehicleNumber: true,
          drivetrain: true,

          powerHp: true,
          massKg: true,

          tireBrand: true,
          tireModel: true,
          tireTreadwear: true,

          engineModified: true,
          suspensionModified: true,

          requestedStartNumber: true,
          assignedStartNumber: true,

          baseCoefficient: true,
          finalCoefficient: true,

          isPublic: true,
          adminComment: true,

          createdAt: true,
          updatedAt: true,

          competition: {
            select: {
              id: true,
              slug: true,
              shortName: true,
              title: true,
            },
          },

          competitionClass: {
            select: {
              id: true,
              code: true,
              name: true,
            },
          },
        },
      });

    const total = applications.length;

    const submitted = applications.filter(
      (application) =>
        application.status ===
        ApplicationStatus.SUBMITTED,
    ).length;

    const underReview = applications.filter(
      (application) =>
        application.status ===
        ApplicationStatus.UNDER_REVIEW,
    ).length;

    const approved = applications.filter(
      (application) =>
        application.status ===
        ApplicationStatus.APPROVED,
    ).length;

    const rejected = applications.filter(
      (application) =>
        application.status ===
        ApplicationStatus.REJECTED,
    ).length;

    const published = applications.filter(
      (application) => application.isPublic,
    ).length;

    const currentCompetitions =
      await this.prisma.competition.count({
        where: {
          status:
            CompetitionStatus.REGISTRATION_OPEN,
        },
      });

    return {
      stats: {
        total,
        submitted,
        underReview,
        approved,
        rejected,
        published,
        currentCompetitions,
      },

      applications: applications.map(
        (application) => ({
          ...application,

          baseCoefficient: Number(
            application.baseCoefficient,
          ),

          finalCoefficient: Number(
            application.finalCoefficient,
          ),
        }),
      ),
    };
  }

  async getStatus(publicNumber: string) {
    const application =
      await this.prisma.application.findUnique({
        where: {
          publicNumber,
        },

        select: {
          publicNumber: true,
          status: true,
          adminComment: true,
          assignedStartNumber: true,
          finalCoefficient: true,

          competition: {
            select: {
              title: true,
              startsAt: true,
            },
          },

          createdAt: true,
          updatedAt: true,
        },
      });

    if (!application) {
      throw new NotFoundException(
        'Заявка не найдена',
      );
    }

    return {
      ...application,

      finalCoefficient: Number(
        application.finalCoefficient,
      ),
    };
  }
}