import Link from 'next/link';

import { getAdminOverview } from '@/lib/api';
import type {
  AdminApplication,
  ApplicationStatus,
} from '@/lib/types';

export const dynamic = 'force-dynamic';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
});

function getStatusLabel(status: ApplicationStatus) {
  switch (status) {
    case 'SUBMITTED':
      return 'Новая';

    case 'UNDER_REVIEW':
      return 'На проверке';

    case 'CHANGES_REQUESTED':
      return 'Нужны исправления';

    case 'APPROVED':
      return 'Подтверждена';

    case 'REJECTED':
      return 'Отклонена';

    case 'TECH_PASSED':
      return 'Допущена';

    case 'TECH_FAILED':
      return 'Не допущена';

    case 'WITHDRAWN':
      return 'Отменена';

    default:
      return status;
  }
}

function getStatusClass(status: ApplicationStatus) {
  switch (status) {
    case 'SUBMITTED':
      return 'admin-status-new';

    case 'UNDER_REVIEW':
      return 'admin-status-review';

    case 'APPROVED':
    case 'TECH_PASSED':
      return 'admin-status-approved';

    case 'REJECTED':
    case 'TECH_FAILED':
      return 'admin-status-rejected';

    case 'CHANGES_REQUESTED':
      return 'admin-status-changes';

    default:
      return 'admin-status-neutral';
  }
}

function getParticipantName(
  application: AdminApplication,
) {
  return [
    application.lastName,
    application.firstName,
    application.middleName,
  ]
    .filter(Boolean)
    .join(' ');
}

export default async function AdminPage() {
  const overview = await getAdminOverview();

  const stats = [
    {
      value: overview.stats.total,
      label: 'Всего заявок',
      description: 'За всё время',
    },
    {
      value: overview.stats.submitted,
      label: 'Новых заявок',
      description: 'Ещё не проверены',
    },
    {
      value: overview.stats.underReview,
      label: 'На проверке',
      description: 'Обрабатываются',
    },
    {
      value: overview.stats.approved,
      label: 'Подтверждено',
      description: 'Допущены организатором',
    },
  ];

  return (
    <section className="admin-page">
      <div className="container">
        <div className="admin-page-header">
          <div>
            <p className="eyebrow">
              Панель организатора
            </p>

            <h1>Заявки участников</h1>

            <p>
              Проверка регистрационных данных,
              автомобилей и предварительных
              коэффициентов.
            </p>
          </div>

          <Link
            className="button button-secondary"
            href="/"
          >
            Открыть публичный сайт
          </Link>
        </div>

        <div className="admin-dashboard-stats">
          {stats.map((stat) => (
            <article
              className="admin-dashboard-stat"
              key={stat.label}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
              <small>{stat.description}</small>
            </article>
          ))}
        </div>

        <div className="admin-secondary-stats">
          <span>
            Опубликовано участников:{' '}
            <strong>{overview.stats.published}</strong>
          </span>

          <span>
            Отклонено:{' '}
            <strong>{overview.stats.rejected}</strong>
          </span>

          <span>
            Открытых соревнований:{' '}
            <strong>
              {overview.stats.currentCompetitions}
            </strong>
          </span>
        </div>

        <section className="admin-applications-card">
          <div className="admin-applications-heading">
            <div>
              <p className="eyebrow">
                Предварительная регистрация
              </p>

              <h2>Последние заявки</h2>
            </div>

            <span className="admin-applications-count">
              {overview.applications.length}
            </span>
          </div>

          {overview.applications.length === 0 ? (
            <div className="admin-empty-state">
              <h3>Заявок пока нет</h3>
              <p>
                Новые заявки появятся здесь после
                заполнения публичной формы регистрации.
              </p>
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-applications-table">
                <thead>
                  <tr>
                    <th>Заявка</th>
                    <th>Участник</th>
                    <th>Автомобиль</th>
                    <th>Класс</th>
                    <th>Коэффициент</th>
                    <th>Статус</th>
                    <th>Дата</th>
                  </tr>
                </thead>

                <tbody>
                  {overview.applications.map(
                    (application) => (
                      <tr key={application.id}>
                        <td>
                          <div className="admin-application-number">
                            <strong>
                              {application.publicNumber}
                            </strong>

                            <span>
                              {application.competition.shortName}
                            </span>
                          </div>
                        </td>

                        <td>
                          <div className="admin-participant">
                            <strong>
                              {getParticipantName(application)}
                            </strong>

                            <span>{application.city}</span>
                          </div>
                        </td>

                        <td>
                          <div className="admin-vehicle">
                            <strong>
                              {application.vehicleMake}{' '}
                              {application.vehicleModel}
                            </strong>

                            <span>
                              {application.powerHp} л.с. ·{' '}
                              {application.massKg} кг
                            </span>
                          </div>
                        </td>

                        <td>
                          <span className="admin-class-badge">
                            {application.competitionClass.name}
                          </span>
                        </td>

                        <td>
                          <strong className="admin-coefficient">
                            {application.finalCoefficient.toFixed(
                              2,
                            )}
                          </strong>
                        </td>

                        <td>
                          <span
                            className={`admin-status ${getStatusClass(
                              application.status,
                            )}`}
                          >
                            {getStatusLabel(
                              application.status,
                            )}
                          </span>
                        </td>

                        <td>
                          <span className="admin-date">
                            {dateFormatter.format(
                              new Date(
                                application.createdAt,
                              ),
                            )}
                          </span>
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="admin-security-notice">
          <strong>
            Временный режим разработки
          </strong>

          <span>
            Страница пока не защищена авторизацией.
            Не публикуйте эту версию сайта в открытом
            доступе.
          </span>
        </div>
      </div>
    </section>
  );
}