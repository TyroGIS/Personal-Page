import { projects } from '../../data/content';
import ProjectCard from './ProjectCard';
import useScrollReveal from '../../hooks/useScrollReveal';
import styles from './Projects.module.css';

export default function Projects() {
  const ref = useScrollReveal({ threshold: 0.1 });

  return (
    <div ref={ref} className={`${styles.projects} reveal`}>
      <h2 className={styles.heading}>Projects</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
