import { FiMail, FiGithub } from 'react-icons/fi';
import { contact } from '../../data/content';
import useScrollReveal from '../../hooks/useScrollReveal';
import styles from './Contact.module.css';

export default function Contact() {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div ref={ref} className={`${styles.contact} reveal`}>
      <h2 className={styles.heading}>Contact</h2>
      <div className={styles.list}>
        <a href={`mailto:${contact.email}`} className={styles.item}>
          <FiMail className={styles.icon} />
          <span className={styles.label}>Email</span>
          <span className={styles.value}>{contact.email}</span>
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className={styles.item}>
          <FiGithub className={styles.icon} />
          <span className={styles.label}>GitHub</span>
          <span className={styles.value}>{contact.githubName}</span>
        </a>
      </div>
    </div>
  );
}
