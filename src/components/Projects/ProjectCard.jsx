import { FiExternalLink, FiGithub } from 'react-icons/fi';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.desc}>{project.description}</p>
      <div className={styles.techStack}>
        {project.tech.map((t) => (
          <span key={t} className={styles.tech}>{t}</span>
        ))}
      </div>
      <div className={styles.links}>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <FiExternalLink />
            <span>Live</span>
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
            <FiGithub />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </div>
  );
}
