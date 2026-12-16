import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownAZ,
  ArrowUpAZ,
  Check,
  Download,
  Link2,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  AgeRangeFilter,
  GenderFilter,
  SortField,
  SortOrder,
  UserFilters,
} from '../types/user';
import { AGE_RANGE_OPTIONS } from '../utils/userFilters';
import styles from './UsersToolbar.module.css';

interface ActiveFilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

interface UsersToolbarProps {
  searchInput: string;
  filters: UserFilters;
  companies: string[];
  states: string[];
  totalUsers: number;
  filteredCount: number;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onGenderChange: (value: GenderFilter) => void;
  onAgeRangeChange: (value: AgeRangeFilter) => void;
  onCompanyChange: (value: string) => void;
  onStateChange: (value: string) => void;
  onSortByChange: (value: SortField) => void;
  onSortOrderToggle: () => void;
  onResetFilters: () => void;
  onExportCsv: () => void;
  onShareSearch: () => Promise<boolean> | boolean;
}

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: 'name', label: 'Nome' },
  { value: 'age', label: 'Idade' },
  { value: 'company', label: 'Empresa' },
  { value: 'city', label: 'Cidade' },
];

export function UsersToolbar({
  searchInput,
  filters,
  companies,
  states,
  totalUsers,
  filteredCount,
  hasActiveFilters,
  onSearchChange,
  onGenderChange,
  onAgeRangeChange,
  onCompanyChange,
  onStateChange,
  onSortByChange,
  onSortOrderToggle,
  onResetFilters,
  onExportCsv,
  onShareSearch,
}: UsersToolbarProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key !== '/' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName?.toLowerCase();
      if (
        tagName === 'input' ||
        tagName === 'textarea' ||
        tagName === 'select' ||
        target?.isContentEditable ||
        document.querySelector('[role="dialog"], [role="alertdialog"]')
      ) {
        return;
      }

      event.preventDefault();
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!linkCopied) return;
    const timer = window.setTimeout(() => setLinkCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [linkCopied]);

  async function handleShareClick() {
    const ok = await onShareSearch();
    if (ok) {
      setLinkCopied(true);
    }
  }

  const sortOrderLabel: Record<SortOrder, string> = {
    asc: 'Crescente',
    desc: 'Decrescente',
  };

  const activeChips: ActiveFilterChip[] = [];

  if (searchInput.trim() !== '') {
    activeChips.push({
      key: 'search',
      label: `Busca: "${searchInput.trim()}"`,
      onRemove: () => onSearchChange(''),
    });
  }

  if (filters.gender !== 'all') {
    activeChips.push({
      key: 'gender',
      label: `Sexo: ${filters.gender === 'male' ? 'Masculino' : 'Feminino'}`,
      onRemove: () => onGenderChange('all'),
    });
  }

  if (filters.ageRange !== 'all') {
    const ageLabel =
      AGE_RANGE_OPTIONS.find((opt) => opt.value === filters.ageRange)?.label ??
      filters.ageRange;
    activeChips.push({
      key: 'ageRange',
      label: `Idade: ${ageLabel}`,
      onRemove: () => onAgeRangeChange('all'),
    });
  }

  if (filters.company !== 'all') {
    activeChips.push({
      key: 'company',
      label: `Empresa: ${filters.company}`,
      onRemove: () => onCompanyChange('all'),
    });
  }

  if (filters.state !== 'all') {
    activeChips.push({
      key: 'state',
      label: `Estado: ${filters.state}`,
      onRemove: () => onStateChange('all'),
    });
  }

  const dropdownFilterCount =
    (filters.gender !== 'all' ? 1 : 0) +
    (filters.ageRange !== 'all' ? 1 : 0) +
    (filters.company !== 'all' ? 1 : 0) +
    (filters.state !== 'all' ? 1 : 0);

  return (
    <section
      className={styles.toolbar}
      aria-label="Pesquisa e filtros de funcionários"
    >
      <div className={styles.topRow}>
        <div>
          <h2 className={styles.sectionTitle}>Lista de funcionários</h2>
          <p className={styles.resultCount}>
            Exibindo <strong>{filteredCount}</strong> de{' '}
            <strong>{totalUsers}</strong> funcionários
          </p>
        </div>

        <div className={styles.topActions}>
          <button
            type="button"
            className={`${styles.shareButton} ${
              linkCopied ? styles.shareButtonCopied : ''
            }`}
            onClick={handleShareClick}
            title="Copiar link com os filtros e ordenação atuais"
            aria-label="Copiar link da busca atual"
          >
            {linkCopied ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Link2 size={15} aria-hidden="true" />
            )}
            <span>{linkCopied ? 'Link copiado!' : 'Copiar link'}</span>
          </button>

          <button
            type="button"
            className={styles.exportButton}
            onClick={onExportCsv}
            disabled={filteredCount === 0}
            title="Baixar a lista atualmente filtrada em formato CSV"
          >
            <Download size={15} aria-hidden="true" />
            <span>Exportar CSV</span>
          </button>
        </div>
      </div>

      <div className={styles.searchRow}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon} aria-hidden="true">
            <Search size={17} />
          </span>
          <input
            ref={searchInputRef}
            type="search"
            value={searchInput}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Pesquisar por nome, sobrenome, e-mail ou empresa..."
            aria-label="Pesquisar funcionários"
            className={styles.searchInput}
          />
          {searchInput ? (
            <button
              type="button"
              className={styles.clearSearchButton}
              onClick={() => {
                onSearchChange('');
                searchInputRef.current?.focus();
              }}
              aria-label="Limpar pesquisa"
            >
              <X size={16} />
            </button>
          ) : (
            <kbd
              className={styles.searchShortcut}
              title="Pressione / para pesquisar rapidamente"
              aria-hidden="true"
            >
              /
            </kbd>
          )}
        </div>

        <button
          type="button"
          className={`${styles.mobileFilterToggle} ${
            mobileFiltersOpen || dropdownFilterCount > 0
              ? styles.mobileFilterToggleActive
              : ''
          }`}
          onClick={() => setMobileFiltersOpen((prev) => !prev)}
          aria-expanded={mobileFiltersOpen}
          aria-controls="dashboard-filters-panel"
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          <span>
            Filtros{dropdownFilterCount > 0 ? ` (${dropdownFilterCount})` : ''}
          </span>
        </button>
      </div>

      {activeChips.length > 0 && (
        <div
          className={styles.activeChipsBar}
          role="region"
          aria-label="Filtros ativos"
        >
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              className={styles.filterChip}
              onClick={chip.onRemove}
              aria-label={`Remover filtro ${chip.label}`}
            >
              <span className={styles.filterChipText}>{chip.label}</span>
              <X size={13} aria-hidden="true" />
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              className={styles.clearInlineButton}
              onClick={onResetFilters}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Limpar tudo</span>
            </button>
          )}
        </div>
      )}

      <div
        id="dashboard-filters-panel"
        className={`${styles.filtersGrid} ${
          mobileFiltersOpen ? styles.filtersGridMobileOpen : ''
        }`}
      >
        <div className={styles.field}>
          <label htmlFor="filter-gender" className={styles.label}>
            Sexo
          </label>
          <select
            id="filter-gender"
            value={filters.gender}
            onChange={(e) => onGenderChange(e.target.value as GenderFilter)}
            className={styles.select}
          >
            <option value="all">Todos</option>
            <option value="male">Masculino</option>
            <option value="female">Feminino</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-age" className={styles.label}>
            Faixa de idade
          </label>
          <select
            id="filter-age"
            value={filters.ageRange}
            onChange={(e) => onAgeRangeChange(e.target.value as AgeRangeFilter)}
            className={styles.select}
          >
            {AGE_RANGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-company" className={styles.label}>
            Empresa
          </label>
          <select
            id="filter-company"
            value={filters.company}
            onChange={(e) => onCompanyChange(e.target.value)}
            className={styles.select}
          >
            <option value="all">Todas as empresas</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="filter-state" className={styles.label}>
            Estado
          </label>
          <select
            id="filter-state"
            value={filters.state}
            onChange={(e) => onStateChange(e.target.value)}
            className={styles.select}
          >
            <option value="all">Todos os estados</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="sort-by" className={styles.label}>
            Ordenar por
          </label>
          <div className={styles.sortGroup}>
            <select
              id="sort-by"
              value={filters.sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortField)}
              className={styles.select}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              className={styles.sortOrderButton}
              onClick={onSortOrderToggle}
              title={`Ordem: ${sortOrderLabel[filters.sortOrder]} (clique para inverter)`}
              aria-label={`Inverter ordenação. Atual: ${sortOrderLabel[filters.sortOrder]}`}
            >
              {filters.sortOrder === 'asc' ? (
                <ArrowUpAZ size={16} aria-hidden="true" />
              ) : (
                <ArrowDownAZ size={16} aria-hidden="true" />
              )}
              <span>{filters.sortOrder === 'asc' ? 'Cresc.' : 'Decr.'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
