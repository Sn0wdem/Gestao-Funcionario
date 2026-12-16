import type { User } from '../types/user';

export interface DashboardStats {
  total: number;
  maleCount: number;
  femaleCount: number;
  averageAge: number;
  oldestUser: User | null;
  youngestUser: User | null;
}

export interface GenderChartItem {
  name: string;
  value: number;
  color: string;
}

export interface CompanyChartItem {
  company: string;
  count: number;
}

export interface AverageAgeByGenderItem {
  gender: string;
  averageAge: number;
  color: string;
}

export function calculateDashboardStats(users: User[]): DashboardStats {
  if (users.length === 0) {
    return {
      total: 0,
      maleCount: 0,
      femaleCount: 0,
      averageAge: 0,
      oldestUser: null,
      youngestUser: null,
    };
  }

  let maleCount = 0;
  let femaleCount = 0;
  let ageSum = 0;
  let oldestUser = users[0];
  let youngestUser = users[0];

  for (const user of users) {
    if (user.gender === 'male') maleCount += 1;
    if (user.gender === 'female') femaleCount += 1;

    ageSum += user.age;

    if (user.age > oldestUser.age) oldestUser = user;
    if (user.age < youngestUser.age) youngestUser = user;
  }

  const averageAge = Number((ageSum / users.length).toFixed(1));

  return {
    total: users.length,
    maleCount,
    femaleCount,
    averageAge,
    oldestUser,
    youngestUser,
  };
}

export function getGenderChartData(users: User[]): GenderChartItem[] {
  const { maleCount, femaleCount } = calculateDashboardStats(users);

  return [
    { name: 'Masculino', value: maleCount, color: '#002299' },
    { name: 'Feminino', value: femaleCount, color: '#008A20' },
  ];
}

export function getCompanyChartData(
  users: User[],
  topLimit = 10,
): CompanyChartItem[] {
  const counts = new Map<string, number>();

  for (const user of users) {
    const companyName = user.company?.name || 'Não informada';
    counts.set(companyName, (counts.get(companyName) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([company, count]) => ({ company, count }))
    .sort((a, b) => b.count - a.count || a.company.localeCompare(b.company, 'pt-BR'))
    .slice(0, topLimit);
}

export function getAverageAgeByGenderData(
  users: User[],
): AverageAgeByGenderItem[] {
  let maleSum = 0;
  let maleCount = 0;
  let femaleSum = 0;
  let femaleCount = 0;

  for (const user of users) {
    if (user.gender === 'male') {
      maleSum += user.age;
      maleCount += 1;
    } else if (user.gender === 'female') {
      femaleSum += user.age;
      femaleCount += 1;
    }
  }

  return [
    {
      gender: 'Masculino',
      averageAge: maleCount > 0 ? Number((maleSum / maleCount).toFixed(1)) : 0,
      color: '#002299',
    },
    {
      gender: 'Feminino',
      averageAge:
        femaleCount > 0 ? Number((femaleSum / femaleCount).toFixed(1)) : 0,
      color: '#008A20',
    },
  ];
}
