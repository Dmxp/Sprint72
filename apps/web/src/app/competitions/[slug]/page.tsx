import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCompetition } from '@/lib/api';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Yekaterinburg',
});

export default async function CompetitionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let competition;

  try {
    competition = await getCompetition(slug);
  } catch {
    notFound();
  }

  const grouped = competition.classes.map((competitionClass) => ({
    competitionClass,
    applications: competition.applications.filter(
      (application) => application.competitionClass.id === competitionClass.id,
    ),
  }));

  return (
    <>
      <section className="competition-hero">
        <div className="container">
          <span className="status-badge status-open">Регистрация открыта</span>
          <p className="eyebrow">{competition.shortName}</p>
          <h1>{competition.title}</h1>
          <div className="event-facts">
            <span>📅 {dateFormatter.format(new Date(competition.startsAt))}</span>
            <span>📍 {competition.city}{competition.venue ? `, ${competition.venue}` : ''}</span>
            <span>⏱ До {dateFormatter.format(new Date(competition.registrationEndsAt))}</span>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary button-large" href={`/competitions/${slug}/register`}>
              Подать заявку
            </Link>
            <a className="button button-ghost button-large" href="#participants">Список участников</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <article className="content-card">
            <p className="eyebrow">Об этапе</p>
            <h2>Информация для участников</h2>
            <p>{competition.description}</p>
            <div className="info-grid">
              <div><span>Классы</span><strong>{competition.classes.map((item) => item.name).join(', ')}</strong></div>
              <div><span>Дисциплина</span><strong>{competition.disciplines.map((item) => item.name).join(', ')}</strong></div>
              <div><span>Заявок</span><strong>{competition.applications.length}</strong></div>
              <div><span>Коэффициент</span><strong>масса / мощность</strong></div>
            </div>
          </article>
          <aside className="content-card coefficient-card">
            <p className="eyebrow">Расчёт</p>
            <h2>Что означает коэффициент?</h2>
            <p>Базовое значение рассчитывается как масса автомобиля в килограммах, делённая на мощность в лошадиных силах.</p>
            <p className="formula">масса ÷ мощность</p>
            <small>Модификаторы двигателя и подвески пока демонстрационные и должны быть сверены с официальным регламентом.</small>
          </aside>
        </div>
      </section>

      <section className="section section-soft" id="participants">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Предварительная регистрация</p>
              <h2>Участники</h2>
            </div>
            <span className="muted">Показываются только подтверждённые заявки</span>
          </div>

          <div className="participant-groups">
            {grouped.map(({ competitionClass, applications }) => (
              <section className="participants-card" key={competitionClass.id}>
                <div className="participants-card-heading">
                  <h3>Класс {competitionClass.name}</h3>
                  <span>{applications.length} участников</span>
                </div>
                {applications.length === 0 ? (
                  <p className="empty-state">Подтверждённых участников пока нет.</p>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>№</th>
                          <th>Участник</th>
                          <th>Автомобиль</th>
                          <th>Шины</th>
                          <th>Коэффициент</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.map((application, index) => (
                          <tr key={application.id}>
                            <td>{application.assignedStartNumber ?? index + 1}</td>
                            <td><strong>{application.lastName} {application.firstName}</strong><small>{application.city}</small></td>
                            <td>{application.vehicleMake} {application.vehicleModel}</td>
                            <td>{application.tireBrand} {application.tireModel}{application.tireTreadwear ? ` · TW ${application.tireTreadwear}` : ''}</td>
                            <td><span className="coefficient-pill">{application.finalCoefficient.toFixed(2)} кг/л.с.</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
