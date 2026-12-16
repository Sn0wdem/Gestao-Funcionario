import { X } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTheme } from '../../hooks/useTheme';
import type { GenderFilter } from '../../types/user';
import type { AverageAgeByGenderItem } from '../../utils/dashboardStats';
import styles from './Charts.module.css';

interface AverageAgeByGenderChartProps {
  data: AverageAgeByGenderItem[];
  selectedGender: GenderFilter;
  onSelectGender: (gender: GenderFilter) => void;
}

function labelToGender(label: string): GenderFilter {
  return label === 'Masculino' ? 'male' : 'female';
}

export function AverageAgeByGenderChart({
  data,
  selectedGender,
  onSelectGender,
}: AverageAgeByGenderChartProps) {
  const { isDark } = useTheme();

  const themedData = data.map((item) => ({
    ...item,
    color:
      item.gender === 'Masculino'
        ? isDark
          ? '#6ea8ff'
          : '#002299'
        : isDark
          ? '#38e878'
          : '#008A20',
  }));

  function handleBarClick(entry: AverageAgeByGenderItem) {
    const clicked = labelToGender(entry.gender);
    onSelectGender(selectedGender === clicked ? 'all' : clicked);
  }

  return (
    <article className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div className={styles.chartHeaderText}>
          <h2 className={styles.chartTitle}>Média de idade por sexo</h2>
          <p className={styles.chartSubtitle}>
            Comparativo em anos · clique em uma barra para filtrar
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

      <div className={`${styles.chartBody} ${styles.interactiveChart}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={themedData}
            margin={{ top: 12, right: 16, left: -8, bottom: 8 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(148, 163, 184, 0.22)'}
            />
            <XAxis
              dataKey="gender"
              tick={{ fontSize: 12, fill: isDark ? '#e4e4e7' : '#475569' }}
              axisLine={{ stroke: isDark ? 'rgba(255, 255, 255, 0.14)' : '#e5e7eb' }}
              tickLine={false}
            />
            <YAxis
              unit=" a"
              domain={[0, 'dataMax + 8']}
              tick={{ fontSize: 12, fill: isDark ? '#a1a1aa' : '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{
                fill: isDark
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(15, 23, 42, 0.035)',
              }}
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
              formatter={(value) => {
                const formatted = Number(value ?? 0)
                  .toFixed(1)
                  .replace('.', ',');
                return [`${formatted} anos`, 'Média de idade'];
              }}
            />
            <Bar
              dataKey="averageAge"
              radius={[8, 8, 0, 0]}
              maxBarSize={72}
              onClick={(_, index) => {
                const entry = themedData[index];
                if (entry) handleBarClick(entry);
              }}
            >
              {themedData.map((entry) => {
                const entryGender = labelToGender(entry.gender);
                const isDimmed =
                  selectedGender !== 'all' && selectedGender !== entryGender;

                return (
                  <Cell
                    key={entry.gender}
                    fill={entry.color}
                    fillOpacity={isDimmed ? 0.3 : 1}
                    style={{ cursor: 'pointer' }}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}
