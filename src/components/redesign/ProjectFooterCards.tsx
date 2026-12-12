import { ArrowUpRight } from 'lucide-react';
import styles from './projectFooterCards.module.css';

const projects = [
  {
    name: 'ALCO.SK',
    title: 'Bezpečnostné systémy na mieru',
    description: 'Kamery · Alarmy · Kontrola vstupu · Revízie',
    href: 'https://www.alco.sk/',
    image: 'alco',
  },
  {
    name: 'BrakeLight',
    title: 'Malý modul, výraznejšie svetlo',
    description: 'Moduly zadného svetla pre vybrané motocykle BMW a Honda',
    href: 'https://www.brakelight.eu/',
    image: 'brakelight',
  },
  {
    name: 'Prenájom odvlhčovačov',
    title: 'Vlhkosť pod kontrolou',
    description: 'Prenájom odvlhčovačov na vysúšanie priestorov',
    href: 'https://www.odvlhcovaceprenajom.sk/',
    image: 'odvlhcovace',
  },
];

export default function ProjectFooterCards() {
  return (
    <section className={styles.section}>
      <h2 id="footer-projects-title" className={styles.heading}>Naše ďalšie projekty</h2>
      <nav aria-labelledby="footer-projects-title" className={styles.grid}>
        {projects.map(({ name, title, description, href, image }) => (
          <a key={href} href={href} className={styles.card}>
            <div className={styles.visual}>
              <img
                src={`/footer-projects/${image}.webp`}
                width={800}
                height={400}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.copy}>
              <span className={styles.name}>{name}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <span className={styles.arrow} aria-hidden="true"><ArrowUpRight size={20} /></span>
          </a>
        ))}
      </nav>
    </section>
  );
}
