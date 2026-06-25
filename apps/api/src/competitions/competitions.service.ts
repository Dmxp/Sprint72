import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompetitionsService {
  constructor(private readonly prisma: PrismaService) {}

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

  async findBySlug(slug: string) {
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
      throw new NotFoundException('Соревнование не найдено');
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
}
