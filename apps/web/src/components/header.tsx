import Link from 'next/link';

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Sprint72 — главная">
          <span className="brand-mark">S72</span>
          <span>
            <strong>Sprint72</strong>
            <small>концепт автоспортивной платформы</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Основная навигация">
          <Link href="/competitions">Соревнования</Link>
          <Link href="/admin">Организаторам</Link>
        </nav>
      </div>
    </header>
  );
}
