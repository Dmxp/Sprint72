export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { CompetitionCard } from '@/components/competition-card';
import { getCompetition, getCompetitions } from '@/lib/api';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
});

export default async function HomePage() {
  const competitions = await getCompetitions();

  const currentSummary =
    competitions.find((item) => item.status === 'REGISTRATION_OPEN') ??
    competitions[0];

  const current = currentSummary
    ? await getCompetition(currentSummary.slug)
    : null;

  return (
    <>
      <section className="hero event-home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              Чемпионат Тюменской области · сезон 2026
            </p>

            <h1>Автоспорт 72</h1>

            <p className="hero-lead">
              Календарь автомобильных соревнований Тюменской области,
              регистрация участников, предварительные списки и результаты
              этапов.
            </p>

            <div className="hero-actions">
              {current && current.status === 'REGISTRATION_OPEN' && (
                <Link
                  className="button button-primary button-large"
                  href={`/competitions/${current.slug}/register`}
                >
                  Подать заявку на этап
                </Link>
              )}

              <Link
                className="button button-ghost button-large"
                href="/competitions"
              >
                Календарь соревнований
              </Link>
            </div>
          </div>

          {current && (
            <aside
              className="hero-event-card"
              aria-label="Ближайшее соревнование"
            >
              <div className="hero-event-card-top">
                <span className="hero-event-label">Ближайший этап</span>

                <span
                  className={`status-badge ${
                    current.status === 'REGISTRATION_OPEN'
                      ? 'status-open'
                      : ''
                  }`}
                >
                  {current.status === 'REGISTRATION_OPEN'
                    ? 'Регистрация открыта'
                    : 'Регистрация закрыта'}
                </span>
              </div>

              <h2 className="hero-event-title">{current.title}</h2>

              <div className="hero-event-row">
                <span>Дата проведения</span>
                <strong>
                  {dateFormatter.format(new Date(current.startsAt))}
                </strong>
              </div>

              <div className="hero-event-row">
                <span>Место проведения</span>
                <strong>
                  {current.city}
                  {current.venue ? `, ${current.venue}` : ''}
                </strong>
              </div>

              <div className="hero-event-row">
                <span>Дисциплина</span>
                <strong>
                  {current.disciplines
                    .map((discipline) => discipline.name)
                    .join(', ')}
                </strong>
              </div>

              <div className="hero-event-row">
                <span>Предварительных заявок</span>
                <strong>{current.applications?.length ?? 0}</strong>
              </div>

              <Link
                className="hero-event-link"
                href={`/competitions/${current.slug}`}
              >
                Перейти на страницу этапа →
              </Link>
            </aside>
          )}
        </div>
      </section>

      {current && (
        <section className="section current-event-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Текущий этап</p>
                <h2>{current.shortName}</h2>
              </div>

              <Link
                href={`/competitions/${current.slug}`}
                className="text-link"
              >
                Подробная информация →
              </Link>
            </div>

            <div className="current-event-grid">
              <article className="current-event-main">
                <span className="current-event-caption">
                  Соревнование
                </span>

                <h3>{current.title}</h3>

                {current.description && (
                  <p>{current.description}</p>
                )}

                <div className="current-event-actions">
                  {current.status === 'REGISTRATION_OPEN' && (
                    <Link
                      className="button button-primary"
                      href={`/competitions/${current.slug}/register`}
                    >
                      Зарегистрироваться
                    </Link>
                  )}

                  <Link
                    className="button button-secondary"
                    href={`/competitions/${current.slug}#participants`}
                  >
                    Список участников
                  </Link>
                </div>
              </article>

              <div className="event-information-grid">
                <article className="event-information-card">
                  <span>Регистрация до</span>
                  <strong>
                    {dateFormatter.format(
                      new Date(current.registrationEndsAt),
                    )}
                  </strong>
                </article>

                <article className="event-information-card">
                  <span>Зачётные классы</span>
                  <strong>
                    {current.classes
                      .map((competitionClass) => competitionClass.name)
                      .join(', ')}
                  </strong>
                </article>

                <article className="event-information-card">
                  <span>Участников</span>
                  <strong>{current.applications?.length ?? 0}</strong>
                </article>

                <article className="event-information-card">
                  <span>Место</span>
                  <strong>
                    {current.city}
                    {current.venue ? `, ${current.venue}` : ''}
                  </strong>
                </article>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Сезон 2026</p>
              <h2>Календарь соревнований</h2>
            </div>

            <Link href="/competitions" className="text-link">
              Все соревнования →
            </Link>
          </div>

          {competitions.length === 0 ? (
            <p className="empty-state">
              Соревнования пока не опубликованы.
            </p>
          ) : (
            <div className="cards-grid">
              {competitions.slice(0, 3).map((competition) => (
                <CompetitionCard
                  key={competition.id}
                  competition={competition}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}