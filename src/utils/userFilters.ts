import type { AgeRangeFilter, User, UserFilters } from '../types/user';
import { getFullName } from './formatters';

export const AGE_RANGE_OPTIONS: { value: AgeRangeFilter; label: string }[] = [
  { value: 'all', label: 'Todas as idades' },
  { value: '18-25', label: '18 a 25 anos' },
  { value: '26-35', label: '26 a 35 anos' },
  { value: '36-45', label: '36 a 45 anos' },
  { value: '46+', label: '46 anos ou mais' },
];

export const INITIAL_USER_FILTERS: UserFilters = {
  search: '',
  gender: 'all',
  ageRange: 'all',
  company: 'all',
  state: 'all',
  sortBy: 'name',
  sortOrder: 'asc',
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function matchesAgeRange(age: number, range: AgeRangeFilter): boolean {
  switch (range) {
    case '18-25':
      return age >= 18 && age <= 25;
    case '26-35':
      return age >= 26 && age <= 35;
    case '36-45':
      return age >= 36 && age <= 45;
    case '46+':
      return age >= 46;
    case 'all':
    default:
      return true;
  }
}

export function getUniqueCompanies(users: User[]): string[] {
  const set = new Set<string>();
  for (const user of users) {
    if (user.company?.name) {
      set.add(user.company.name);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export function getUniqueStates(users: User[]): string[] {
  const set = new Set<string>();
  for (const user of users) {
    if (user.address?.state) {
      set.add(user.address.state);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

/**
 * Aplica pesquisa, filtros simultâneos e ordenação em sequência sobre a lista de usuários,
 * sem modificar o array original.
 */
export function filterAndSortUsers(users: User[], filters: UserFilters): User[] {
  const query = normalizeText(filters.search);

  const filtered = users.filter((user) => {
    if (query) {
      const searchableFields = [
        user.firstName,
        user.lastName,
        getFullName(user),
        user.email,
        user.company?.name ?? '',
      ];
      const matchesSearch = searchableFields.some((field) =>
        normalizeText(field).includes(query),
      );
      if (!matchesSearch) return false;
    }

    if (filters.gender !== 'all' && user.gender !== filters.gender) {
      return false;
    }

    if (!matchesAgeRange(user.age, filters.ageRange)) {
      return false;
    }

    if (filters.company !== 'all' && user.company?.name !== filters.company) {
      return false;
    }

    if (filters.state !== 'all' && user.address?.state !== filters.state) {
      return false;
    }

    return true;
  });

  const multiplier = filters.sortOrder === 'asc' ? 1 : -1;

  return [...filtered].sort((a, b) => {
    let comparison = 0;

    switch (filters.sortBy) {
      case 'name':
        comparison = getFullName(a).localeCompare(getFullName(b), 'pt-BR');
        break;
      case 'age':
        comparison = a.age - b.age;
        break;
      case 'company':
        comparison = (a.company?.name ?? '').localeCompare(
          b.company?.name ?? '',
          'pt-BR',
        );
        break;
      case 'city':
        comparison = (a.address?.city ?? '').localeCompare(
          b.address?.city ?? '',
          'pt-BR',
        );
        break;
    }

    return comparison * multiplier;
  });
}
