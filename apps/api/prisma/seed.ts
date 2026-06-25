import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, ApplicationStatus, CompetitionStatus, Drivetrain, Gender } from '../src/generated/prisma/client';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const competition = await prisma.competition.upsert({
    where: { slug: 'asphalt-sprint-2026-stage-3' },
    update: {},
    create: {
      slug: 'asphalt-sprint-2026-stage-3',
      shortName: '3 этап АС-2026',
      title: '3 этап Чемпионата Тюменской области «Асфальтовый спринт 2026»',
      description: 'Демонстрационный этап. Все данные в проекте вымышлены и используются только для показа интерфейса.',
      city: 'Тюмень',
      venue: 'Автодром, демонстрационная локация',
      startsAt: new Date('2026-08-30T09:00:00+05:00'),
      registrationStartsAt: new Date('2026-06-01T09:00:00+05:00'),
      registrationEndsAt: new Date('2026-08-28T18:00:00+05:00'),
      status: CompetitionStatus.REGISTRATION_OPEN,
      engineModifier: 1.1,
      suspensionModifier: 1.2,
      disciplines: {
        create: [{ name: 'Асфальтовый спринт', slug: 'asphalt-sprint' }],
      },
      classes: {
        create: [
          { name: '1400', code: '1400', sortOrder: 10 },
          { name: '1600', code: '1600', sortOrder: 20 },
          { name: '2000', code: '2000', sortOrder: 30 },
          { name: 'Свободный', code: 'FREE', sortOrder: 40 },
        ],
      },
    },
    include: { disciplines: true, classes: true },
  });

  const discipline = competition.disciplines[0];
  const class2000 = competition.classes.find((item) => item.code === '2000')!;

  await prisma.application.upsert({
    where: { publicNumber: 'AS26-DEMO1' },
    update: {},
    create: {
      publicNumber: 'AS26-DEMO1',
      competitionId: competition.id,
      disciplineId: discipline.id,
      classId: class2000.id,
      lastName: 'Палаумов',
      firstName: 'Дмитрий',
      gender: Gender.MALE,
      city: 'Тюмень',
      phone: '+7 999 000-00-00',
      email: 'demo@example.com',
      requestedStartNumber: 72,
      assignedStartNumber: 72,
      vehicleMake: 'Ford',
      vehicleModel: 'Focus',
      vehicleNumber: 'А000АА72',
      drivetrain: Drivetrain.FWD,
      powerHp: 125,
      massKg: 1275,
      tireBrand: 'Sailun',
      tireModel: 'Atrezzo R01 Sport',
      tireTreadwear: 200,
      baseCoefficient: 10.2,
      finalCoefficient: 10.2,
      coefficientDetails: {
        massKg: 1275,
        powerHp: 125,
        formula: 'massKg / powerHp',
        engineModifier: 1,
        suspensionModifier: 1,
      },
      status: ApplicationStatus.APPROVED,
      isPublic: true,
    },
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
