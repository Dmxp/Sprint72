import type { Metadata } from 'next';
import { Header } from '@/components/header';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sprint72 — автоспортивные соревнования',
  description: 'Неофициальный концепт современной платформы регистрации на автоспортивные соревнования.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <span>© 2026 Sprint72</span>
            <span>Демонстрационный неофициальный проект</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
