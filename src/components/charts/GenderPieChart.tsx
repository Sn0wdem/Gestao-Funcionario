import { X } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useTheme } from '../../hooks/useTheme';
import type { GenderFilter } from '../../types/user';
import type { GenderChartItem } from '../../utils/dashboardStats';
import styles from './Charts.module.css';

interface GenderPieChartProps {
  data: GenderChartItem[];
  selectedGender: GenderFilter;
  onSelectGender: (gender: GenderFilter) => void;
}

function labelToGender(label: string): GenderFilter {
  return label === 'Masculino' ? 'male' : 'female';
}

export function GenderPieChart({
  data,
  selectedGender,
  onSelectGender,
}: GenderPieChartProps) {
  const { isDark } = useTheme();
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const themedData = data.map((item) => ({
    ...item,
    color:
      item.name === 'Masculino'
        ? isDark
          ? '#6ea8ff'
          : '#002299'
        : isDark
          ? '#38e878'
          : '#008A20',
  }));

  function handleSliceClick(entry: GenderChartItem) {
    const clicked = labelToGender(entry.name);
    onSelectGender(selectedGender === clicked ? 'all' : clicked);
  }

  return (
    <article className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div className={styles.chartHeaderText}>
          <h2 className={styles.chartTitle}>Usuários por sexo</h2>
          <p className={styles.chartSubtitle}>
            Toque em uma fatia ou na legenda abaixo para filtrar
          </p>
        </div>

        {selectedGender !== 'all' && (
          <button
            type="button"
            className={styles.activeChip}
            onClick={() => onSelectGender('all')}
            title="Limpar filtro de sexo"
          >
            <span>{selectedGender === 'male' ? 'Masculino' : 'Feminino'}</span>
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className={`${styles.chartBodyCompact} ${styles.interactiveChart}`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={themedData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={82}
              paddingAngle={3}
              stroke={isDark ? '#0a0a0c' : '#ffffff'}
              strokeWidth={2}
              onClick={(_, index) => {
                const entry = themedData[index];
                if (entry) handleSliceClick(entry);
              }}
            >
              {themedData.map((entry) => {
                const entryGender = labelToGender(entry.name);
                const isDimmed =
                  selectedGender !== 'all' && selectedGender !== entryGender;

                return (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                    fillOpacity={isDimmed ? 0.3 : 1}
                    style={{ cursor: 'pointer' }}
                  />
                );
              })}
            </Pie>
            <Tooltip
              formatter={(value) => [`${value ?? 0} funcionários`, 'Quantidade']}
              contentStyle={{
                backgroundColor: isDark ? '#111114' : '#ffffff',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.18)' : '#e5e7eb',
                borderRadius: '10px',
                boxShadow: isDark
                  ? '0 14px 34px -6px rgba(0, 0, 0, 0.92)'
                  : '0 10px 24px -6px rgba(15, 23, 42, 0.14)',
                padding: '8px 12px',
                fontSize: '0.82rem',
                color: isDark ? '#fafafa' : '#0f172a',
              }}
              labelStyle={{ color: isDark ? '#fafafa' : '#0f172a', fontWeight: 600 }}
              itemStyle={{ color: isDark ? '#fafafa' : '#0f172a' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.pieLegendGrid}>
        {themedData.map((entry) => {
          const entryGender = labelToGender(entry.name);
          const percent =
            total > 0 ? Math.round((entry.value / total) * 100) : 0;
          const isSelected = selectedGender === entryGender;

          return (
            <button
              key={entry.name}
              type="button"
              className={`${styles.legendButton} ${
                isSelected ? styles.legendButtonActive : ''
              }`}
              onClick={() => handleSliceClick(entry)}
              aria-pressed={isSelected}
            >
              <span
                className={styles.legendSwatch}
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              <span className={styles.legendName}>{entry.name}</span>
              <span className={styles.legendStat}>
                {entry.value} ({percent}%)
              </span>
            </button>
          );
        })}
      </div>
    </article>
  );
}
