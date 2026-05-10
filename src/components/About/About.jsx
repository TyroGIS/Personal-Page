import useScrollReveal from '../../hooks/useScrollReveal';
import { personalInfo, techTags } from '../../data/content';
import styles from './About.module.css';

export default function About() {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div ref={ref} className={`${styles.about} reveal`}>
      <h2 className={styles.heading}>About</h2>
      <div className={styles.grid}>
        <div className={styles.photoWrapper}>
          <img
            src={personalInfo.photo}
            alt={personalInfo.name}
            className={styles.photo}
          />
        </div>
        <div className={styles.content}>
          <p className={styles.intro}>{personalInfo.intro}</p>
          <p className={styles.detail}>{personalInfo.detail}</p>
          <h3 className={styles.skillsHeading}>Tech Stack</h3>
          <div className={styles.tags}>
            {techTags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
