export default function AdminPage() {
  return (
    <section className="section page-section admin-preview">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Закрытая часть</p>
          <h1>Панель организатора</h1>
          <p>На следующем этапе здесь появятся авторизация, проверка заявок и управление соревнованиями.</p>
        </div>
        <div className="admin-grid">
          {[
            ['28', 'Новых заявок'],
            ['6', 'Ожидают проверки'],
            ['4', 'Класса'],
            ['1', 'Текущий этап'],
          ].map(([value, label]) => <article className="admin-stat" key={label}><strong>{value}</strong><span>{label}</span></article>)}
        </div>
        <div className="content-card"><h2>Административные функции не доступны публично</h2><p>В итоговой версии доступ будет защищён входом и серверной проверкой ролей. Сейчас это только макет будущего раздела.</p></div>
      </div>
    </section>
  );
}
