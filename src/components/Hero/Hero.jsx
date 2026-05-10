import useScrollReveal from '../../hooks/useScrollReveal';
import { personalInfo } from '../../data/content';
import styles from './Hero.module.css';

export default function Hero() {
  const ref = useScrollReveal({ threshold: 0.2 });

  return (
    <section id="hero" ref={ref} className={`${styles.hero} reveal`}>
      <h1 className={styles.name}>{personalInfo.name}</h1>
      <div className={styles.accentLine} />
      <p className={styles.subtitle}>
        {personalInfo.taglines.join('  ·  ')}
      </p>
    </section>
  );
}
