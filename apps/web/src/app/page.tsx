export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { CompetitionCard } from '@/components/competition-card';
import { getCompetitions } from '@/lib/api';

export default async function HomePage() {
  const competitions = await getCompetitions();
  const current = competitions[0];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Автоспорт Тюменской области</p>
            <h1>Регистрация на гонки без таблиц, путаницы и устаревшего интерфейса</h1>
            <p className="hero-lead">
              Современная публичная страница этапа, понятная заявка участника и отдельная закрытая
              панель организатора.
            </p>
            <div className="hero-actions">
              {current && (
                <Link className="button button-primary button-large" href={`/competitions/${current.slug}/register`}>
                  Подать заявку
                </Link>
              )}
              <Link className="button button-ghost button-large" href="/competitions">
                Смотреть соревнования
              </Link>
            </div>
          </div>
          <div className="hero-panel" aria-label="Преимущества платформы">
            <div className="metric">
              <strong>5 минут</strong>
              <span>на заполнение заявки</span>
            </div>
            <div className="metric">
              <strong>Автоматически</strong>
              <span>рассчитывается коэффициент</span>
            </div>
            <div className="metric">
              <strong>Отдельно</strong>
              <span>публичный сайт и админка</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Календарь</p>
              <h2>Ближайшие соревнования</h2>
            </div>
            <Link href="/competitions" className="text-link">Все соревнования →</Link>
          </div>
          <div className="cards-grid">
            {competitions.slice(0, 3).map((competition) => (
              <CompetitionCard key={competition.id} competition={competition} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
