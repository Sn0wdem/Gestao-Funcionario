import { useEffect, useState } from 'react';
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
import type { CompanyChartItem } from '../../utils/dashboardStats';
import styles from './Charts.module.css';

interface CompanyBarChartProps {
  data: CompanyChartItem[];
  selectedCompany: string;
  onSelectCompany: (company: string) => void;
}

function truncateLabel(text: string, maxLength = 17): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1)}…`;
}

function useCompactChartWidth(): boolean {
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 640px)').matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const media = window.matchMedia('(max-width: 640px)');
    const onChange = (event: MediaQueryListEvent) => setIsCompact(event.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return isCompact;
}

export function CompanyBarChart({
  data,
  selectedCompany,
  onSelectCompany,
}: CompanyBarChartProps) {
  const { isDark } = useTheme();
  const isCompact = useCompactChartWidth();

  function handleBarClick(entry: CompanyChartItem) {
    onSelectCompany(selectedCompany === entry.company ? 'all' : entry.company);
  }

  const defaultBarFill = isDark ? '#6ea8ff' : '#002299';
  const selectedBarFill = isDark ? '#38e878' : '#008A20';

  return (
    <article className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div className={styles.chartHeaderText}>
          <h2 className={styles.chartTitle}>Usuários por empresa</h2>
          <p className={styles.chartSubtitle}>
            Top {data.length} empresas com mais usuários · toque em uma barra para filtrar
          </p>
        </div>

        {selectedCompany !== 'all' && (
          <button
            type="button"
            className={styles.activeChip}
            onClick={() => onSelectCompany('all')}
            title="Limpar filtro de empresa"
          >
            <span>{truncateLabel(selectedCompany, isCompact ? 15 : 22)}</span>
            <X size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className={`${styles.chartBodyTall} ${styles.interactiveChart}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{
              top: 4,
              right: isCompact ? 12 : 20,
              left: isCompact ? 0 : 8,
              bottom: 4,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(148, 163, 184, 0.22)'}
              horizontal={false}
            />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={{ fontSize: 12, fill: isDark ? '#a1a1aa' : '#64748b' }}
              axisLine={{ stroke: isDark ? 'rgba(255, 255, 255, 0.14)' : '#e5e7eb' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="company"
              width={isCompact ? 102 : 142}
              tickFormatter={(value: string) =>
                truncateLabel(value, isCompact ? 12 : 18)
              }
              tick={{
                fontSize: isCompact ? 11 : 12,
                fill: isDark ? '#e4e4e7' : '#334155',
              }}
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
              formatter={(value) => [`${value ?? 0} funcionários`, 'Total']}
            />
            <Bar
              dataKey="count"
              radius={[0, 6, 6, 0]}
              maxBarSize={24}
              onClick={(_, index) => {
                const entry = data[index];
                if (entry) handleBarClick(entry);
              }}
            >
              {data.map((entry) => {
                const isSelected = selectedCompany === entry.company;
                const isDimmed = selectedCompany !== 'all' && !isSelected;

                return (
                  <Cell
                    key={entry.company}
                    fill={isSelected ? selectedBarFill : defaultBarFill}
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
