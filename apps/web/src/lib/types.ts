export type CompetitionStatus =
  | 'DRAFT'
  | 'REGISTRATION_OPEN'
  | 'REGISTRATION_CLOSED'
  | 'FINISHED'
  | 'ARCHIVED';

export interface CompetitionSummary {
  id: string;
  slug: string;
  shortName: string;
  title: string;
  description?: string | null;
  city: string;
  venue?: string | null;
  startsAt: string;
  registrationStartsAt: string;
  registrationEndsAt: string;
  status: CompetitionStatus;
  _count: { applications: number };
}

export interface CompetitionClass {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  sortOrder: number;
}

export interface Discipline {
  id: string;
  name: string;
  slug: string;
}

export interface PublicApplication {
  id: string;
  publicNumber: string;
  firstName: string;
  lastName: string;
  city: string;
  vehicleMake: string;
  vehicleModel: string;
  tireBrand: string;
  tireModel: string;
  tireTreadwear?: number | null;
  finalCoefficient: number;
  assignedStartNumber?: number | null;
  status: string;
  competitionClass: Pick<CompetitionClass, 'id' | 'name' | 'code'>;
}

export interface CompetitionDetail extends CompetitionSummary {
  engineModifier: number;
  suspensionModifier: number;
  disciplines: Discipline[];
  classes: CompetitionClass[];
  applications: PublicApplication[];
}
export type ApplicationStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'CHANGES_REQUESTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'TECH_PASSED'
  | 'TECH_FAILED'
  | 'WITHDRAWN';

export interface AdminApplication {
  id: string;
  publicNumber: string;
  status: ApplicationStatus;

  firstName: string;
  lastName: string;
  middleName?: string | null;

  city: string;
  phone: string;
  email: string;

  vehicleMake: string;
  vehicleModel: string;
  vehicleNumber?: string | null;
  drivetrain: 'FWD' | 'RWD' | 'AWD';

  powerHp: number;
  massKg: number;

  tireBrand: string;
  tireModel: string;
  tireTreadwear?: number | null;

  engineModified: boolean;
  suspensionModified: boolean;

  requestedStartNumber?: number | null;
  assignedStartNumber?: number | null;

  baseCoefficient: number;
  finalCoefficient: number;

  isPublic: boolean;
  adminComment?: string | null;

  createdAt: string;
  updatedAt: string;

  competition: {
    id: string;
    slug: string;
    shortName: string;
    title: string;
  };

  competitionClass: {
    id: string;
    code: string;
    name: string;
  };
}

export interface AdminOverview {
  stats: {
    total: number;
    submitted: number;
    underReview: number;
    approved: number;
    rejected: number;
    published: number;
    currentCompetitions: number;
  };

  applications: AdminApplication[];
}