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
