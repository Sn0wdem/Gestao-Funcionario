import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type {
  AgeRangeFilter,
  GenderFilter,
  MetricsScope,
  SortField,
  SortOrder,
  UserFilters,
} from '../types/user';
import { INITIAL_USER_FILTERS } from '../utils/userFilters';

const VALID_GENDERS: GenderFilter[] = ['all', 'male', 'female'];
const VALID_AGE_RANGES: AgeRangeFilter[] = [
  'all',
  '18-25',
  '26-35',
  '36-45',
  '46+',
];
const VALID_SORT_FIELDS: SortField[] = ['name', 'age', 'company', 'city'];
const VALID_SORT_ORDERS: SortOrder[] = ['asc', 'desc'];
const VALID_PAGE_SIZES = [10, 20];
const VALID_SCOPES: MetricsScope[] = ['all', 'filtered'];

export interface DashboardUrlState {
  search: string;
  gender: GenderFilter;
  ageRange: AgeRangeFilter;
  company: string;
  state: string;
  sortBy: SortField;
  sortOrder: SortOrder;
  page: number;
  pageSize: number;
  metricsScope: MetricsScope;
}

export function parseDashboardParams(params: URLSearchParams): DashboardUrlState {
  const rawSearch = params.get('q') ?? '';
  const rawGender = params.get('gender') as GenderFilter | null;
  const rawAge = params.get('age') as AgeRangeFilter | null;
  const rawCompany = params.get('company') ?? 'all';
  const rawState = params.get('state') ?? 'all';
  const rawSort = params.get('sort') as SortField | null;
  const rawOrder = params.get('order') as SortOrder | null;
  const rawPage = Number.parseInt(params.get('page') ?? '1', 10);
  const rawSize = Number.parseInt(params.get('size') ?? '10', 10);
  const rawScope = params.get('scope') as MetricsScope | null;

  return {
    search: rawSearch,
    gender:
      rawGender && VALID_GENDERS.includes(rawGender)
        ? rawGender
        : INITIAL_USER_FILTERS.gender,
    ageRange:
      rawAge && VALID_AGE_RANGES.includes(rawAge)
        ? rawAge
        : INITIAL_USER_FILTERS.ageRange,
    company: rawCompany || 'all',
    state: rawState || 'all',
    sortBy:
      rawSort && VALID_SORT_FIELDS.includes(rawSort)
        ? rawSort
        : INITIAL_USER_FILTERS.sortBy,
    sortOrder:
      rawOrder && VALID_SORT_ORDERS.includes(rawOrder)
        ? rawOrder
        : INITIAL_USER_FILTERS.sortOrder,
    page: Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1,
    pageSize: VALID_PAGE_SIZES.includes(rawSize) ? rawSize : 10,
    metricsScope:
      rawScope && VALID_SCOPES.includes(rawScope) ? rawScope : 'all',
  };
}

export function useDashboardParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = useMemo(
    () => parseDashboardParams(searchParams),
    [searchParams],
  );

  const updateParams = useCallback(
    (patch: Partial<DashboardUrlState>, replace = true) => {
      setSearchParams(
        (prev) => {
          const current = parseDashboardParams(prev);
          const merged: DashboardUrlState = { ...current, ...patch };
          const next = new URLSearchParams();

          if (merged.search.trim()) next.set('q', merged.search);
          if (merged.gender !== 'all') next.set('gender', merged.gender);
          if (merged.ageRange !== 'all') next.set('age', merged.ageRange);
          if (merged.company !== 'all') next.set('company', merged.company);
          if (merged.state !== 'all') next.set('state', merged.state);
          if (merged.sortBy !== INITIAL_USER_FILTERS.sortBy) {
            next.set('sort', merged.sortBy);
          }
          if (merged.sortOrder !== INITIAL_USER_FILTERS.sortOrder) {
            next.set('order', merged.sortOrder);
          }
          if (merged.page > 1) next.set('page', String(merged.page));
          if (merged.pageSize !== 10) next.set('size', String(merged.pageSize));
          if (merged.metricsScope !== 'all') {
            next.set('scope', merged.metricsScope);
          }

          return next;
        },
        { replace },
      );
    },
    [setSearchParams],
  );

  const resetAllFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const current = parseDashboardParams(prev);
        const next = new URLSearchParams();
        if (current.pageSize !== 10) next.set('size', String(current.pageSize));
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  const filters: Omit<UserFilters, 'search'> = useMemo(
    () => ({
      gender: state.gender,
      ageRange: state.ageRange,
      company: state.company,
      state: state.state,
      sortBy: state.sortBy,
      sortOrder: state.sortOrder,
    }),
    [
      state.gender,
      state.ageRange,
      state.company,
      state.state,
      state.sortBy,
      state.sortOrder,
    ],
  );

  return {
    state,
    filters,
    updateParams,
    resetAllFilters,
  };
}
