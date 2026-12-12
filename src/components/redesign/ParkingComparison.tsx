import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import styles from './redesign.module.css';
import parking from './parkingComparison.module.css';

const installs = [
  { title: 'Vonkajšia montáž', description: 'Snímač má viditeľný lem na povrchu nárazníka.', crop: parking.outside },
  { title: 'Vnútorná montáž', description: 'Snímač je osadený takmer v rovine nárazníka.', crop: parking.inside },
];

export default function ParkingComparison() {
  return (
    <section className={`${styles.pageContainer} ${styles.contentSection}`} aria-labelledby="porovnanie-montaze">
      <div className={styles.contentHeading}>
        <p className={styles.eyebrow}>DETAIL MONTÁŽE</p>
        <h2 id="porovnanie-montaze">Ako vyzerajú snímače na nárazníku?</h2>
      </div>
      <div className={parking.grid}>
        {installs.map(({ title, description, crop }) => (
          <figure key={title} className={`${styles.featureCard} ${parking.card}`}>
            <div className={`${parking.photo} ${crop}`}>
              <Image src="/parkovacie-senzory-porovnanie-montaze.jpg" width={758} height={317} alt={description} unoptimized />
            </div>
            <figcaption className={parking.caption}><h3>{title}</h3><p>{description}</p></figcaption>
          </figure>
        ))}
      </div>
      <div className={parking.prices}>
        <article className={styles.featureCard}><h3>Parkovací asistent s montážou</h3><strong>od 380 € bez DPH</strong><p>Za prednú alebo zadnú stranu vozidla.</p></article>
        <article className={styles.featureCard}><h3>Lakovanie do farby nárazníka</h3><strong>20 € za snímač</strong><p>Lakovanie v profesionálnej lakovni.</p></article>
      </div>
      <div className={parking.footer}>
        <p><strong>20 rokov bez reklamácie snímačov</strong> podľa evidencie ALCO.SK.</p>
        <a href="#ponuka" className={styles.primary}>Vyžiadať ponuku <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
