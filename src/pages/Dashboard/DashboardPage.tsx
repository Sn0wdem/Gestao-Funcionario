import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, CheckCircle2, X } from 'lucide-react';
import { DashboardSkeleton } from '../../components/DashboardSkeleton';
import { ErrorState } from '../../components/ErrorState';
import { Header } from '../../components/Header';
import { StatsCards } from '../../components/StatsCards';
import { UserDetailsModal } from '../../components/UserDetailsModal';
import { UsersTable } from '../../components/UsersTable';
import { UsersToolbar } from '../../components/UsersToolbar';
import { AverageAgeByGenderChart } from '../../components/charts/AverageAgeByGenderChart';
import { CompanyBarChart } from '../../components/charts/CompanyBarChart';
import { GenderPieChart } from '../../components/charts/GenderPieChart';
import { useDashboardParams } from '../../hooks/useDashboardParams';
import { useDebounce } from '../../hooks/useDebounce';
import { useUsers } from '../../hooks/useUsers';
import type {
  AgeRangeFilter,
  GenderFilter,
  MetricsScope,
  SortField,
  User,
  UserFilters,
} from '../../types/user';
import { copyToClipboard } from '../../utils/clipboard';
import {
  calculateDashboardStats,
  getAverageAgeByGenderData,
  getCompanyChartData,
  getGenderChartData,
} from '../../utils/dashboardStats';
import { downloadUsersCsv } from '../../utils/exportCsv';
import {
  filterAndSortUsers,
  getUniqueCompanies,
  getUniqueStates,
} from '../../utils/userFilters';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const { users, loading, error, refetch } = useUsers();

  const { state: urlState, filters, updateParams, resetAllFilters } =
    useDashboardParams();

  const [searchInput, setSearchInput] = useState(urlState.search);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlState.search);
  const debouncedSearch = useDebounce(searchInput, 280);

  if (urlState.search !== prevUrlSearch) {
    setPrevUrlSearch(urlState.search);
    setSearchInput(urlState.search);
  }

  // Push debounced search into URL query param
  useEffect(() => {
    if (debouncedSearch !== urlState.search) {
      updateParams({ search: debouncedSearch, page: 1 }, true);
    }
  }, [debouncedSearch, urlState.search, updateParams]);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const listSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 420);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const activeFilters: UserFilters = useMemo(
    () => ({
      ...filters,
      search: debouncedSearch,
    }),
    [filters, debouncedSearch],
  );

  const filteredUsers = useMemo(
    () => filterAndSortUsers(users, activeFilters),
    [users, activeFilters],
  );

  const hasActiveFilters =
    searchInput.trim() !== '' ||
    filters.gender !== 'all' ||
    filters.ageRange !== 'all' ||
    filters.company !== 'all' ||
    filters.state !== 'all';

  const metricsSource =
    urlState.metricsScope === 'filtered' ? filteredUsers : users;

  const stats = useMemo(
    () => calculateDashboardStats(metricsSource),
    [metricsSource],
  );

  const genderChartData = useMemo(
    () => getGenderChartData(metricsSource),
    [metricsSource],
  );
  const companyChartData = useMemo(
    () => getCompanyChartData(metricsSource, 10),
    [metricsSource],
  );
  const averageAgeByGenderData = useMemo(
    () => getAverageAgeByGenderData(metricsSource),
    [metricsSource],
  );

  const companies = useMemo(() => getUniqueCompanies(users), [users]);
  const states = useMemo(() => getUniqueStates(users), [users]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / urlState.pageSize),
  );
  const safePage = Math.min(urlState.page, totalPages);

  const paginatedUsers = useMemo(() => {
    const start = (safePage - 1) * urlState.pageSize;
    return filteredUsers.slice(start, start + urlState.pageSize);
  }, [filteredUsers, safePage, urlState.pageSize]);

  function handleSearchChange(value: string) {
    setSearchInput(value);
  }

  function handleGenderChange(gender: GenderFilter) {
    updateParams({ gender, page: 1 });
  }

  function handleAgeRangeChange(ageRange: AgeRangeFilter) {
    updateParams({ ageRange, page: 1 });
  }

  function handleCompanyChange(company: string) {
    updateParams({ company, page: 1 });
  }

  function handleStateChange(state: string) {
    updateParams({ state, page: 1 });
  }

  function handleSortByChange(sortBy: SortField) {
    updateParams({ sortBy, page: 1 });
  }

  function handleSortOrderToggle() {
    updateParams({
      sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc',
      page: 1,
    });
  }

  function handleSortHeaderClick(field: SortField) {
    if (filters.sortBy === field) {
      updateParams({
        sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc',
        page: 1,
      });
    } else {
      updateParams({ sortBy: field, sortOrder: 'asc', page: 1 });
    }
  }

  function handlePageChange(page: number) {
    updateParams({ page });
    if (
      listSectionRef.current &&
      typeof listSectionRef.current.scrollIntoView === 'function'
    ) {
      listSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }

  async function handleShareSearch(): Promise<boolean> {
    const ok = await copyToClipboard(window.location.href);
    if (ok) {
      setToast('Link da busca atual copiado para a área de transferência.');
    }
    return ok;
  }

  function handleScrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePageSizeChange(pageSize: number) {
    updateParams({ pageSize, page: 1 });
  }

  function handleScopeChange(metricsScope: MetricsScope) {
    updateParams({ metricsScope });
  }

  function handleResetFilters() {
    setSearchInput('');
    resetAllFilters();
  }

  return (
    <>
      <Header />

      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>Dashboard de Funcionários</h1>
            <p className={styles.pageSubtitle}>
              Indicadores demográficos, gráficos interativos e diretório completo da equipe.
            </p>
          </div>
        </div>

        {loading && <DashboardSkeleton />}

        {!loading && error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && (
          <>
            <StatsCards
              stats={stats}
              metricsScope={urlState.metricsScope}
              totalCount={users.length}
              filteredCount={filteredUsers.length}
              hasActiveFilters={hasActiveFilters}
              onScopeChange={handleScopeChange}
              onSelectUser={setSelectedUser}
            />

            <section
              className={styles.chartsTopGrid}
              aria-label="Gráficos por sexo"
            >
              <GenderPieChart
                data={genderChartData}
                selectedGender={filters.gender}
                onSelectGender={handleGenderChange}
              />
              <AverageAgeByGenderChart
                data={averageAgeByGenderData}
                selectedGender={filters.gender}
                onSelectGender={handleGenderChange}
              />
            </section>

            <section
              className={styles.chartsFullRow}
              aria-label="Gráfico por empresa"
            >
              <CompanyBarChart
                data={companyChartData}
                selectedCompany={filters.company}
                onSelectCompany={handleCompanyChange}
              />
            </section>

            <section
              ref={listSectionRef}
              className={styles.dataPanel}
              aria-label="Diretório de funcionários"
            >
              <UsersToolbar
                searchInput={searchInput}
                filters={activeFilters}
                companies={companies}
                states={states}
                totalUsers={users.length}
                filteredCount={filteredUsers.length}
                hasActiveFilters={hasActiveFilters}
                onSearchChange={handleSearchChange}
                onGenderChange={handleGenderChange}
                onAgeRangeChange={handleAgeRangeChange}
                onCompanyChange={handleCompanyChange}
                onStateChange={handleStateChange}
                onSortByChange={handleSortByChange}
                onSortOrderToggle={handleSortOrderToggle}
                onResetFilters={handleResetFilters}
                onExportCsv={() => downloadUsersCsv(filteredUsers)}
                onShareSearch={handleShareSearch}
              />

              <UsersTable
                users={paginatedUsers}
                totalFiltered={filteredUsers.length}
                currentPage={safePage}
                totalPages={totalPages}
                pageSize={urlState.pageSize}
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSortHeaderClick={handleSortHeaderClick}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                onResetFilters={handleResetFilters}
                onSelectUser={setSelectedUser}
              />
            </section>
          </>
        )}
      </main>

      <UserDetailsModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {showScrollTop && (
        <button
          type="button"
          className={`${styles.scrollTopButton} ${
            toast ? styles.scrollTopRaised : ''
          }`}
          onClick={handleScrollToTop}
          aria-label="Voltar ao topo da página"
          title="Voltar ao topo"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}

      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{toast}</span>
          <button
            type="button"
            className={styles.toastClose}
            onClick={() => setToast(null)}
            aria-label="Fechar aviso"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
