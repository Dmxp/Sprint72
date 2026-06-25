export const dynamic = 'force-dynamic';

import { CompetitionCard } from '@/components/competition-card';
import { getCompetitions } from '@/lib/api';

export default async function CompetitionsPage() {
  const competitions = await getCompetitions();

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Календарь</p>
          <h1>Соревнования</h1>
          <p>Предстоящие этапы, регистрация участников и опубликованные списки.</p>
        </div>
        <div className="cards-grid">
          {competitions.map((competition) => (
            <CompetitionCard key={competition.id} competition={competition} />
          ))}
        </div>
      </div>
    </section>
  );
}
