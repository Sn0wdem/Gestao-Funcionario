import {
  Award,
  Calendar,
  Sparkles,
  UserCheck,
  UserRound,
  Users,
} from 'lucide-react';
import type { MetricsScope, User } from '../types/user';
import type { DashboardStats } from '../utils/dashboardStats';
import { getFullName } from '../utils/formatters';
import styles from './StatsCards.module.css';

interface StatsCardsProps {
  stats: DashboardStats;
  metricsScope: MetricsScope;
  totalCount: number;
  filteredCount: number;
  hasActiveFilters: boolean;
  onScopeChange: (scope: MetricsScope) => void;
  onSelectUser?: (user: User) => void;
}

export function StatsCards({
  stats,
  metricsScope,
  totalCount,
  filteredCount,
  hasActiveFilters,
  onScopeChange,
  onSelectUser,
}: StatsCardsProps) {
  const malePercent =
    stats.total > 0 ? Math.round((stats.maleCount / stats.total) * 100) : 0;
  const femalePercent =
    stats.total > 0 ? Math.round((stats.femaleCount / stats.total) * 100) : 0;

  const isFilteredView = metricsScope === 'filtered' && hasActiveFilters;

  return (
    <section className={styles.section} aria-label="Indicadores principais">
      <div className={styles.sectionBar}>
        <p className={styles.scopeHint}>
          {isFilteredView
            ? `Indicadores calculados sobre o recorte filtrado (${filteredCount} de ${totalCount}).`
            : `Indicadores calculados sobre a equipe completa (${totalCount} funcionários).`}
        </p>

        <div
          className={styles.segmented}
          role="group"
          aria-label="Escopo das métricas"
        >
          <button
            type="button"
            className={`${styles.segmentButton} ${
              metricsScope === 'all' ? styles.segmentActive : ''
            }`}
            aria-pressed={metricsScope === 'all'}
            onClick={() => onScopeChange('all')}
          >
            Base completa ({totalCount})
          </button>
          <button
            type="button"
            className={`${styles.segmentButton} ${
              metricsScope === 'filtered' ? styles.segmentActive : ''
            }`}
            aria-pressed={metricsScope === 'filtered'}
            onClick={() => onScopeChange('filtered')}
          >
            Recorte filtrado ({filteredCount})
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        <article className={`${styles.card} ${styles.cardFeatured}`}>
          <div className={styles.topRow}>
            <span className={styles.label}>Total de funcionários</span>
            <span className={styles.iconAccent} aria-hidden="true">
              <Users size={15} />
            </span>
          </div>
          <div className={styles.value}>{stats.total}</div>
          <div
            className={styles.ratioTrack}
            title={`Homens: ${malePercent}% · Mulheres: ${femalePercent}%`}
            aria-hidden="true"
          >
            <span
              className={styles.ratioMale}
              style={{ width: `${malePercent}%` }}
            />
            <span
              className={styles.ratioFemale}
              style={{ width: `${femalePercent}%` }}
            />
          </div>
          <span className={styles.meta}>
            {isFilteredView ? 'No filtro atual' : 'Base ativa completa'}
          </span>
        </article>

        <article className={styles.card}>
          <div className={styles.topRow}>
            <span className={styles.label}>Homens</span>
            <span className={styles.iconMuted} aria-hidden="true">
              <UserCheck size={15} />
            </span>
          </div>
          <div className={styles.value}>{stats.maleCount}</div>
          <span className={styles.meta}>
            <span className={styles.dotBlue} aria-hidden="true" />
            {malePercent}% do escopo
          </span>
        </article>

        <article className={styles.card}>
          <div className={styles.topRow}>
            <span className={styles.label}>Mulheres</span>
            <span className={styles.iconMuted} aria-hidden="true">
              <UserRound size={15} />
            </span>
          </div>
          <div className={styles.value}>{stats.femaleCount}</div>
          <span className={styles.meta}>
            <span className={styles.dotGreen} aria-hidden="true" />
            {femalePercent}% do escopo
          </span>
        </article>

        <article className={styles.card}>
          <div className={styles.topRow}>
            <span className={styles.label}>Média de idade</span>
            <span className={styles.iconMuted} aria-hidden="true">
              <Calendar size={15} />
            </span>
          </div>
          <div className={styles.value}>
            {stats.total > 0
              ? `${stats.averageAge.toFixed(1).replace('.', ',')} anos`
              : '—'}
          </div>
          <span className={styles.meta}>
            {isFilteredView ? 'Média do recorte' : 'Média geral da equipe'}
          </span>
        </article>

        <article className={styles.card}>
          <div className={styles.topRow}>
            <span className={styles.label}>Mais velho</span>
            <span className={styles.iconMuted} aria-hidden="true">
              <Award size={15} />
            </span>
          </div>
          <div className={styles.value}>
            {stats.oldestUser ? `${stats.oldestUser.age} anos` : '—'}
          </div>
          {stats.oldestUser && onSelectUser ? (
            <button
              type="button"
              className={styles.metaButton}
              onClick={() => onSelectUser(stats.oldestUser!)}
              title={`Ver detalhes de ${getFullName(stats.oldestUser)}`}
            >
              {getFullName(stats.oldestUser)}
            </button>
          ) : (
            <span className={styles.meta}>
              {stats.oldestUser ? getFullName(stats.oldestUser) : 'Sem dados'}
            </span>
          )}
        </article>

        <article className={styles.card}>
          <div className={styles.topRow}>
            <span className={styles.label}>Mais novo</span>
            <span className={styles.iconMuted} aria-hidden="true">
              <Sparkles size={15} />
            </span>
          </div>
          <div className={styles.value}>
            {stats.youngestUser ? `${stats.youngestUser.age} anos` : '—'}
          </div>
          {stats.youngestUser && onSelectUser ? (
            <button
              type="button"
              className={styles.metaButton}
              onClick={() => onSelectUser(stats.youngestUser!)}
              title={`Ver detalhes de ${getFullName(stats.youngestUser)}`}
            >
              {getFullName(stats.youngestUser)}
            </button>
          ) : (
            <span className={styles.meta}>
              {stats.youngestUser ? getFullName(stats.youngestUser) : 'Sem dados'}
            </span>
          )}
        </article>
      </div>
    </section>
  );
}
