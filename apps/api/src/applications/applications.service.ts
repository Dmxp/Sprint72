import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { CompetitionStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateApplicationDto } from './dto/create-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateApplicationDto) {
    const competition = await this.prisma.competition.findUnique({
      where: { id: dto.competitionId },
      include: { disciplines: true, classes: true },
    });

    if (!competition) {
      throw new NotFoundException('Соревнование не найдено');
    }

    const now = new Date();
    if (
      competition.status !== CompetitionStatus.REGISTRATION_OPEN ||
      now < competition.registrationStartsAt ||
      now > competition.registrationEndsAt
    ) {
      throw new BadRequestException('Регистрация на это соревнование закрыта');
    }

    if (!competition.disciplines.some((item) => item.id === dto.disciplineId)) {
      throw new BadRequestException('Выбранная дисциплина не относится к соревнованию');
    }
    if (!competition.classes.some((item) => item.id === dto.classId)) {
      throw new BadRequestException('Выбранный класс не относится к соревнованию');
    }

    const baseCoefficient = dto.massKg / dto.powerHp;
    const engineModifier = dto.engineModified ? Number(competition.engineModifier) : 1;
    const suspensionModifier = dto.suspensionModified ? Number(competition.suspensionModifier) : 1;
    const finalCoefficient = baseCoefficient / engineModifier / suspensionModifier;
    const publicNumber = `AS26-${randomBytes(3).toString('hex').toUpperCase()}`;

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

  async getStatus(publicNumber: string) {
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
      throw new NotFoundException('Заявка не найдена');
    }

    return {
      ...application,
      finalCoefficient: Number(application.finalCoefficient),
    };
  }
}
