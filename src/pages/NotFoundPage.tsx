import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <section className={styles.wrap}>
      <span className={styles.code}>404 // NOT FOUND</span>
      <h1 className={styles.title}>Página no encontrada</h1>
      <p className={styles.text}>
        La asignatura o proyecto que buscas no existe o ha cambiado de ruta.
      </p>
      <Link to="/" className={styles.btn}>
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Volver al HUB principal</span>
      </Link>
    </section>
  );
}
