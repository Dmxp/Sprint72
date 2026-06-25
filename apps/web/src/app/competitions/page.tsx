import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getCompetition } from '@/lib/api';
import type { CompetitionStatus } from '@/lib/types';

const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
});

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Asia/Yekaterinburg',
});

function getStatusLabel(status: CompetitionStatus) {
  switch (status) {
    case 'DRAFT':
      return 'Черновик';

    case 'REGISTRATION_OPEN':
      return 'Регистрация открыта';

    case 'REGISTRATION_CLOSED':
      return 'Регистрация завершена';

    case 'FINISHED':
      return 'Этап завершён';

    case 'ARCHIVED':
      return 'Архив';

    default:
      return 'Статус не указан';
  }
}

export default async function CompetitionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const competition = await getCompetition(slug).catch(() => null);

  if (!competition) {
    notFound();
  }

  const registrationOpen =
    competition.status === 'REGISTRATION_OPEN';

  const groupedApplications = competition.classes.map(
    (competitionClass) => ({
      competitionClass,
      applications: competition.applications.filter(
        (application) =>
          application.competitionClass.id === competitionClass.id,
      ),
    }),
  );

  return (
    <>
      <section className="competition-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Навигация">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/competitions">Соревнования</Link>
            <span>/</span>
            <strong>{competition.shortName}</strong>
          </nav>

          <div className="competition-status-row">
            <span
              className={`status-badge ${
                registrationOpen ? 'status-open' : ''
              }`}
            >
              {getStatusLabel(competition.status)}
            </span>

            <span className="competition-season">
              Сезон 2026
            </span>
          </div>

          <p className="eyebrow">{competition.shortName}</p>

          <h1>{competition.title}</h1>

          <div className="event-facts">
            <div className="event-fact">
              <span>Дата проведения</span>
              <strong>
                {dateTimeFormatter.format(
                  new Date(competition.startsAt),
                )}
              </strong>
            </div>

            <div className="event-fact">
              <span>Место</span>
              <strong>
                {competition.city}
                {competition.venue
                  ? `, ${competition.venue}`
                  : ''}
              </strong>
            </div>

            <div className="event-fact">
              <span>Регистрация до</span>
              <strong>
                {dateTimeFormatter.format(
                  new Date(competition.registrationEndsAt),
                )}
              </strong>
            </div>
          </div>

          <div className="competition-class-list">
            {competition.classes.map((competitionClass) => (
              <span
                className="competition-class-pill"
                key={competitionClass.id}
              >
                Класс {competitionClass.name}
              </span>
            ))}
          </div>

          <div className="hero-actions">
            {registrationOpen && (
              <Link
                className="button button-primary button-large"
                href={`/competitions/${slug}/register`}
              >
                Подать заявку
              </Link>
            )}

            <a
              className="button button-ghost button-large"
              href="#participants"
            >
              Список участников
            </a>
          </div>
        </div>
      </section>

      <nav className="competition-navigation">
        <div className="container competition-navigation-inner">
          <a href="#about">Об этапе</a>
          <a href="#coefficient">Расчёт коэффициента</a>
          <a href="#participants">
            Участники
            <span>{competition.applications.length}</span>
          </a>
        </div>
      </nav>

      <section className="section" id="about">
        <div className="container competition-content-layout">
          <article className="event-description-card">
            <p className="eyebrow">Информация об этапе</p>
            <h2>{competition.shortName}</h2>

            <p className="event-description">
              {competition.description ??
                'Подробная информация о соревновании будет опубликована организатором.'}
            </p>

            <div className="event-detail-list">
              <div>
                <span>Дисциплина</span>
                <strong>
                  {competition.disciplines
                    .map((discipline) => discipline.name)
                    .join(', ')}
                </strong>
              </div>

              <div>
                <span>Зачётные классы</span>
                <strong>
                  {competition.classes
                    .map(
                      (competitionClass) =>
                        competitionClass.name,
                    )
                    .join(', ')}
                </strong>
              </div>

              <div>
                <span>Дата проведения</span>
                <strong>
                  {dateFormatter.format(
                    new Date(competition.startsAt),
                  )}
                </strong>
              </div>

              <div>
                <span>Город</span>
                <strong>{competition.city}</strong>
              </div>
            </div>
          </article>

          <aside className="event-summary-card">
            <div className="event-summary-heading">
              <p className="eyebrow">Кратко</p>
              <h2>Сведения об этапе</h2>
            </div>

            <div className="event-summary-list">
              <div>
                <span>Статус</span>
                <strong>
                  {getStatusLabel(competition.status)}
                </strong>
              </div>

              <div>
                <span>Предварительных участников</span>
                <strong>
                  {competition.applications.length}
                </strong>
              </div>

              <div>
                <span>Количество классов</span>
                <strong>{competition.classes.length}</strong>
              </div>

              <div>
                <span>Окончание регистрации</span>
                <strong>
                  {dateTimeFormatter.format(
                    new Date(
                      competition.registrationEndsAt,
                    ),
                  )}
                </strong>
              </div>
            </div>

            {registrationOpen && (
              <Link
                className="button button-primary event-summary-button"
                href={`/competitions/${slug}/register`}
              >
                Зарегистрироваться
              </Link>
            )}
          </aside>
        </div>
      </section>

      <section
        className="section section-soft"
        id="coefficient"
      >
        <div className="container coefficient-section-layout">
          <div>
            <p className="eyebrow">Расчёт автомобиля</p>
            <h2 className="coefficient-section-title">
              Коэффициент массы и мощности
            </h2>

            <p className="coefficient-section-description">
              Коэффициент используется для распределения
              автомобилей по условиям соревнования. Базовое
              значение определяется как отношение массы автомобиля
              к мощности двигателя.
            </p>
          </div>

          <article className="coefficient-calculation-card">
            <div className="coefficient-formula">
              <span>Масса автомобиля, кг</span>
              <strong>÷</strong>
              <span>Мощность двигателя, л.с.</span>
            </div>

            <div className="coefficient-modifiers">
              <div>
                <span>Доработка двигателя</span>
                <strong>
                  коэффициент {competition.engineModifier}
                </strong>
              </div>

              <div>
                <span>Доработка подвески</span>
                <strong>
                  коэффициент {competition.suspensionModifier}
                </strong>
              </div>
            </div>

            <p>
              Окончательный коэффициент проверяется организатором
              после рассмотрения сведений об автомобиле.
            </p>
          </article>
        </div>
      </section>

      <section
        className="section participants-section"
        id="participants"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                Предварительная регистрация
              </p>
              <h2>Список участников</h2>
            </div>

            <div className="participants-total">
              <strong>{competition.applications.length}</strong>
              <span>подтверждённых участников</span>
            </div>
          </div>

          <p className="participants-note">
            В списке отображаются только заявки, опубликованные
            организатором соревнования.
          </p>

          <div className="participant-groups">
            {groupedApplications.map(
              ({ competitionClass, applications }) => (
                <section
                  className="participants-card"
                  key={competitionClass.id}
                >
                  <div className="participants-card-heading">
                    <div>
                      <span className="participants-class-caption">
                        Зачётная группа
                      </span>
                      <h3>Класс {competitionClass.name}</h3>
                    </div>

                    <span>
                      {applications.length} участник(ов)
                    </span>
                  </div>

                  {applications.length === 0 ? (
                    <p className="empty-state">
                      Подтверждённых участников пока нет.
                    </p>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Стартовый №</th>
                            <th>Участник</th>
                            <th>Город</th>
                            <th>Автомобиль</th>
                            <th>Шины</th>
                            <th>Коэффициент</th>
                          </tr>
                        </thead>

                        <tbody>
                          {applications.map((application) => (
                            <tr key={application.id}>
                              <td>
                                <span className="start-number">
                                  {application.assignedStartNumber ??
                                    '—'}
                                </span>
                              </td>

                              <td>
                                <strong>
                                  {application.lastName}{' '}
                                  {application.firstName}
                                </strong>
                              </td>

                              <td>{application.city}</td>

                              <td>
                                {application.vehicleMake}{' '}
                                {application.vehicleModel}
                              </td>

                              <td>
                                {application.tireBrand}{' '}
                                {application.tireModel}

                                {application.tireTreadwear
                                  ? ` · TW ${application.tireTreadwear}`
                                  : ''}
                              </td>

                              <td>
                                <span className="coefficient-pill">
                                  {application.finalCoefficient.toFixed(
                                    2,
                                  )}{' '}
                                  кг/л.с.
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}