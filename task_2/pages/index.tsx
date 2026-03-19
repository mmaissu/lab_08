import Link from "next/link";
import { GetStaticProps } from "next";

interface HomeProps {
  buildTime: string;
}

export default function Home({ buildTime }: HomeProps) {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1> Lab 8.2 SSR vs SSG</h1>

      <section
      style={{ marginBottom: '30px', border: '1px solid #ddd', padding: '20px' }}>
        <h2>Статистическая страница</h2>
        <p>Эта страница была построена в {buildTime}</p>
        <p><i>Если вы обновите страницу, время не изменится</i></p>
      </section>

      <nav>
        <h2>Навигация:</h2>
        <ul>
          <li>
            <Link href="/dashboard" style={{ color: 'blue', fontSize: '18px' }}>
              Перейти в SSR Dashboard (Данные в реальном времени)
            </Link>
          </li>
        </ul>
      </nav>

      <footer style={{ marginTop: '50px', color: '#666' }}>
        <h3>Краткие выводы для README:</h3>
        <ul>
          <li><strong>SSG:</strong> Быстрее, так как HTML готов заранее. Подходит для блогов.</li>
          <li><strong>SSR:</strong> Всегда актуальные данные, но сервер работает при каждом клике. Подходит для личных кабинетов.</li>
        </ul>
      </footer>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      buildTime: new Date().toLocaleTimeString(),
    },
  };
};
    