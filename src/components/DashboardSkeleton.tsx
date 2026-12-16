import styles from './DashboardSkeleton.module.css';

export function DashboardSkeleton() {
  return (
    <div
      className={styles.wrapper}
      role="status"
      aria-label="Carregando dados dos funcionários"
    >
      <div className={styles.cardsGrid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={`${styles.skeleton} ${styles.cardBox}`}
          />
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <div className={`${styles.skeleton} ${styles.chartBox}`} />
        <div className={`${styles.skeleton} ${styles.chartBox}`} />
      </div>

      <div className={`${styles.skeleton} ${styles.tableBox}`} />
    </div>
  );
}
