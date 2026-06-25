import Link from 'next/link';
import type { CompetitionSummary } from '@/lib/types';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
});

export function CompetitionCard({ competition }: { competition: CompetitionSummary }) {
  const registrationOpen = competition.status === 'REGISTRATION_OPEN';

  return (
    <article className="competition-card">
      <div className="competition-card-top">
        <span className={`status-badge ${registrationOpen ? 'status-open' : ''}`}>
          {registrationOpen ? 'Регистрация открыта' : 'Регистрация закрыта'}
        </span>
        <span className="muted">{competition._count.applications} заявок</span>
      </div>
      <div>
        <p className="eyebrow">{competition.shortName}</p>
        <h3>{competition.title}</h3>
        <p className="competition-meta">
          {dateFormatter.format(new Date(competition.startsAt))} · {competition.city}
        </p>
      </div>
      <div className="card-actions">
        <Link className="button button-secondary" href={`/competitions/${competition.slug}`}>
          Подробнее
        </Link>
        {registrationOpen && (
          <Link className="button button-primary" href={`/competitions/${competition.slug}/register`}>
            Подать заявку
          </Link>
        )}
      </div>
    </article>
  );
}
