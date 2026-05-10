import { personalInfo } from '../../data/content';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p className={styles.text}>&copy; {year} {personalInfo.name}. All rights reserved.</p>
    </footer>
  );
}
