import type {
  AdminOverview,
  CompetitionDetail,
  CompetitionSummary,
} from './types';

const serverApiUrl = process.env.API_INTERNAL_URL ?? 'http://localhost:3001/api';

async function apiFetch<T>(path: string): Promise<T> {
  const response = await fetch(`${serverApiUrl}${path}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getCompetitions() {
  return apiFetch<CompetitionSummary[]>('/competitions');
}

export function getCompetition(slug: string) {
  return apiFetch<CompetitionDetail>(`/competitions/${slug}`);
}
export function getAdminOverview() {
  return apiFetch<AdminOverview>(
    '/applications/admin/overview',
  );
}
