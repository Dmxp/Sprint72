'use client';

import { FormEvent, useMemo, useState } from 'react';
import type { CompetitionDetail } from '@/lib/types';

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

type Result = {
  publicNumber: string;
  status: string;
  baseCoefficient: number;
  finalCoefficient: number;
};

export function RegistrationForm({ competition }: { competition: CompetitionDetail }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [mass, setMass] = useState(1275);
  const [power, setPower] = useState(125);
  const [engineModified, setEngineModified] = useState(false);
  const [suspensionModified, setSuspensionModified] = useState(false);

  const coefficient = useMemo(() => {
    if (!mass || !power) return 0;
    const base = mass / power;
    return base / (engineModified ? competition.engineModifier : 1) /
      (suspensionModified ? competition.suspensionModifier : 1);
  }, [mass, power, engineModified, suspensionModified, competition]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch(`${apiUrl}/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          powerHp: Number(payload.powerHp),
          massKg: Number(payload.massKg),
          requestedStartNumber: payload.requestedStartNumber ? Number(payload.requestedStartNumber) : undefined,
          tireTreadwear: payload.tireTreadwear ? Number(payload.tireTreadwear) : undefined,
          engineModified,
          suspensionModified,
          forcedInduction: payload.forcedInduction === 'on',
          sportClutch: payload.sportClutch === 'on',
          differentialLock: payload.differentialLock === 'on',
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const message = Array.isArray(data.message) ? data.message.join(', ') : data.message;
        throw new Error(message || 'Не удалось отправить заявку');
      }

      setResult(data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Неизвестная ошибка');
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <div className="success-card">
        <div className="success-icon">✓</div>
        <p className="eyebrow">Заявка принята</p>
        <h1>Спасибо! Данные отправлены организатору</h1>
        <p>Сохраните номер заявки — по нему позже можно будет проверить статус.</p>
        <div className="application-number">{result.publicNumber}</div>
        <div className="info-grid">
          <div><span>Статус</span><strong>Ожидает проверки</strong></div>
          <div><span>Коэффициент</span><strong>{result.finalCoefficient.toFixed(2)} кг/л.с.</strong></div>
        </div>
      </div>
    );
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <input type="hidden" name="competitionId" value={competition.id} />

      <section className="form-section">
        <div className="form-section-number">1</div>
        <div className="form-section-content">
          <div className="form-section-heading"><h2>Дисциплина и класс</h2><p>Выберите категорию участия.</p></div>
          <div className="form-grid form-grid-3">
            <label>Дисциплина<select name="disciplineId" required defaultValue={competition.disciplines[0]?.id}>{competition.disciplines.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label>Класс<select name="classId" required defaultValue={competition.classes[0]?.id}>{competition.classes.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label>Желаемый стартовый номер<input name="requestedStartNumber" type="number" min="1" max="999" placeholder="Например, 72" /></label>
          </div>
        </div>
      </section>

      <section className="form-section">
        <div className="form-section-number">2</div>
        <div className="form-section-content">
          <div className="form-section-heading"><h2>Участник</h2><p>Контактные данные не публикуются в открытом списке.</p></div>
          <div className="form-grid form-grid-3">
            <label>Фамилия<input name="lastName" required minLength={2} /></label>
            <label>Имя<input name="firstName" required minLength={2} /></label>
            <label>Отчество<input name="middleName" /></label>
            <label>Пол<select name="gender" defaultValue="MALE"><option value="MALE">Мужской</option><option value="FEMALE">Женский</option></select></label>
            <label>Город<input name="city" required defaultValue="Тюмень" /></label>
            <label>Телефон<input name="phone" required type="tel" placeholder="+7 999 000-00-00" /></label>
            <label className="span-2">Электронная почта<input name="email" required type="email" placeholder="name@example.com" /></label>
          </div>
        </div>
      </section>

      <section className="form-section">
        <div className="form-section-number">3</div>
        <div className="form-section-content">
          <div className="form-section-heading"><h2>Автомобиль и шины</h2><p>Укажите фактическую мощность и массу без водителя.</p></div>
          <div className="form-grid form-grid-3">
            <label>Марка<input name="vehicleMake" required placeholder="Ford" /></label>
            <label>Модель<input name="vehicleModel" required placeholder="Focus" /></label>
            <label>Гос. номер<input name="vehicleNumber" placeholder="А000АА72" /></label>
            <label>Привод<select name="drivetrain" defaultValue="FWD"><option value="FWD">Передний</option><option value="RWD">Задний</option><option value="AWD">Полный</option></select></label>
            <label>Мощность, л.с.<input name="powerHp" required type="number" min="20" max="3000" value={power} onChange={(event) => setPower(Number(event.target.value))} /></label>
            <label>Масса, кг<input name="massKg" required type="number" min="300" max="10000" value={mass} onChange={(event) => setMass(Number(event.target.value))} /></label>
            <label>Марка шин<input name="tireBrand" required placeholder="Sailun" /></label>
            <label>Модель шин<input name="tireModel" required placeholder="Atrezzo R01 Sport" /></label>
            <label>Treadwear<input name="tireTreadwear" type="number" min="20" max="1000" placeholder="200" /></label>
          </div>
        </div>
      </section>

      <section className="form-section">
        <div className="form-section-number">4</div>
        <div className="form-section-content">
          <div className="form-section-heading"><h2>Технические изменения</h2><p>Отметьте установленные доработки.</p></div>
          <div className="switch-grid">
            <label className="switch-row"><span><strong>Доработан двигатель</strong><small>Применяется модификатор {competition.engineModifier}</small></span><input type="checkbox" checked={engineModified} onChange={(event) => setEngineModified(event.target.checked)} /></label>
            <label className="switch-row"><span><strong>Доработана подвеска</strong><small>Применяется модификатор {competition.suspensionModifier}</small></span><input type="checkbox" checked={suspensionModified} onChange={(event) => setSuspensionModified(event.target.checked)} /></label>
            <label className="switch-row"><span><strong>Нагнетатель воздуха</strong><small>Турбина или компрессор</small></span><input name="forcedInduction" type="checkbox" /></label>
            <label className="switch-row"><span><strong>Спортивное сцепление</strong><small>Нештатный узел</small></span><input name="sportClutch" type="checkbox" /></label>
            <label className="switch-row"><span><strong>Блокировка дифференциала</strong><small>Механическая или электронная</small></span><input name="differentialLock" type="checkbox" /></label>
          </div>
          <label className="textarea-label">Описание остальных доработок<textarea name="modifications" rows={4} placeholder="Кратко опишите изменения автомобиля" /></label>
        </div>
      </section>

      <section className="coefficient-preview">
        <div><p className="eyebrow">Предварительный расчёт</p><h2>{coefficient.toFixed(2)} кг/л.с.</h2><p>{mass} кг ÷ {power} л.с.{engineModified ? ` ÷ ${competition.engineModifier}` : ''}{suspensionModified ? ` ÷ ${competition.suspensionModifier}` : ''}</p></div>
        <small>Формула в демонстрационной версии будет уточнена по официальному регламенту.</small>
      </section>

      {error && <div className="form-error">{error}</div>}
      <label className="consent"><input type="checkbox" required /> <span>Подтверждаю достоверность данных и согласен на их обработку для организации соревнования.</span></label>
      <button className="button button-primary button-large submit-button" type="submit" disabled={submitting}>{submitting ? 'Отправляем…' : 'Отправить заявку'}</button>
    </form>
  );
}
