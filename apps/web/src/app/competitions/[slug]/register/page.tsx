import { notFound } from 'next/navigation';
import { getCompetition } from '@/lib/api';
import { RegistrationForm } from './registration-form';

export default async function RegisterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let competition;

  try {
    competition = await getCompetition(slug);
  } catch {
    notFound();
  }

  return (
    <section className="section page-section registration-page">
      <div className="container narrow-container">
        <div className="page-heading">
          <p className="eyebrow">Регистрация участника</p>
          <h1>{competition.shortName}</h1>
          <p>{competition.title}</p>
        </div>
        <div className="demo-notice"><strong>Демонстрационный проект.</strong> Не вводите настоящие номера документов или иные чувствительные данные.</div>
        <RegistrationForm competition={competition} />
      </div>
    </section>
  );
}
