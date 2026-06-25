import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getCompetition } from '@/lib/api';
import { RegistrationForm } from './registration-form';

const dateTimeFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
});

export default async function RegisterPage({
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

  return (
    <>
      <section className="registration-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Навигация">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/competitions">Соревнования</Link>
            <span>/</span>
            <Link href={`/competitions/${competition.slug}`}>
              {competition.shortName}
            </Link>
            <span>/</span>
            <strong>Подача заявки</strong>
          </nav>

          <span
            className={`status-badge ${
              registrationOpen ? 'status-open' : ''
            }`}
          >
            {registrationOpen
              ? 'Регистрация открыта'
              : 'Регистрация закрыта'}
          </span>

          <p className="eyebrow">Предварительная регистрация</p>

          <h1>Заявка на участие</h1>

          <p className="registration-hero-description">
            {competition.title}
          </p>

          <div className="registration-hero-facts">
            <div>
              <span>Дата соревнования</span>
              <strong>
                {dateTimeFormatter.format(
                  new Date(competition.startsAt),
                )}
              </strong>
            </div>

            <div>
              <span>Приём заявок до</span>
              <strong>
                {dateTimeFormatter.format(
                  new Date(competition.registrationEndsAt),
                )}
              </strong>
            </div>

            <div>
              <span>Место проведения</span>
              <strong>
                {competition.city}
                {competition.venue
                  ? `, ${competition.venue}`
                  : ''}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="registration-content">
        <div className="container">
          <div className="registration-project-notice">
            <strong>Неофициальная демонстрационная версия.</strong>
            <span>
              Для проверки сайта не указывайте реальные номера
              документов и другие конфиденциальные сведения.
            </span>
          </div>

          {registrationOpen ? (
            <RegistrationForm competition={competition} />
          ) : (
            <div className="registration-closed-card">
              <span className="registration-closed-icon">!</span>

              <div>
                <p className="eyebrow">Приём заявок завершён</p>
                <h2>Регистрация на этот этап закрыта</h2>
                <p>
                  Посмотреть предварительный список участников и
                  информацию о соревновании можно на странице этапа.
                </p>

                <Link
                  className="button button-primary"
                  href={`/competitions/${competition.slug}`}
                >
                  Вернуться на страницу этапа
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}