import { describe, expect, it } from 'vitest';
import type { User } from '../../types/user';
import {
  calculateDashboardStats,
  getAverageAgeByGenderData,
  getCompanyChartData,
  getGenderChartData,
} from '../dashboardStats';

function createMockUser(overrides: Partial<User>): User {
  return {
    id: 1,
    firstName: 'Ana',
    lastName: 'Silva',
    maidenName: '',
    age: 30,
    gender: 'female',
    email: 'ana@empresa.com',
    phone: '+55 11 99999-0000',
    username: 'anasilva',
    birthDate: '1996-5-10',
    image: 'https://example.com/ana.png',
    bloodGroup: 'O+',
    height: 165,
    weight: 60,
    eyeColor: 'Brown',
    hair: { color: 'Black', type: 'Straight' },
    university: 'USP',
    address: {
      address: 'Rua A, 100',
      city: 'São Paulo',
      state: 'São Paulo',
      stateCode: 'SP',
      postalCode: '01000-000',
      coordinates: { lat: 0, lng: 0 },
      country: 'Brasil',
    },
    bank: {
      cardExpire: '12/29',
      cardNumber: '1234567812345678',
      cardType: 'Visa',
      currency: 'BRL',
      iban: 'BR0000',
    },
    company: {
      department: 'Engineering',
      name: 'Acme Tech',
      title: 'Developer',
      address: {
        address: 'Av. Central, 500',
        city: 'São Paulo',
        state: 'São Paulo',
        stateCode: 'SP',
        postalCode: '01000-000',
        coordinates: { lat: 0, lng: 0 },
        country: 'Brasil',
      },
    },
    role: 'user',
    ...overrides,
  };
}

const sampleUsers: User[] = [
  createMockUser({
    id: 1,
    firstName: 'Ana',
    age: 24,
    gender: 'female',
    company: { ...createMockUser({}).company, name: 'Alpha Corp' },
  }),
  createMockUser({
    id: 2,
    firstName: 'Bruno',
    age: 40,
    gender: 'male',
    company: { ...createMockUser({}).company, name: 'Beta Labs' },
  }),
  createMockUser({
    id: 3,
    firstName: 'Carla',
    age: 32,
    gender: 'female',
    company: { ...createMockUser({}).company, name: 'Alpha Corp' },
  }),
];

describe('dashboardStats', () => {
  it('retorna valores zerados para lista vazia', () => {
    expect(calculateDashboardStats([])).toEqual({
      total: 0,
      maleCount: 0,
      femaleCount: 0,
      averageAge: 0,
      oldestUser: null,
      youngestUser: null,
    });
  });

  it('calcula total, contagem por sexo, media de idade, mais velho e mais novo', () => {
    const stats = calculateDashboardStats(sampleUsers);

    expect(stats.total).toBe(3);
    expect(stats.maleCount).toBe(1);
    expect(stats.femaleCount).toBe(2);
    expect(stats.averageAge).toBe(32);
    expect(stats.oldestUser?.firstName).toBe('Bruno');
    expect(stats.youngestUser?.firstName).toBe('Ana');
  });

  it('gera os dados do grafico por sexo e media de idade por sexo', () => {
    const genderData = getGenderChartData(sampleUsers);
    expect(genderData.map((d) => ({ name: d.name, value: d.value }))).toEqual([
      { name: 'Masculino', value: 1 },
      { name: 'Feminino', value: 2 },
    ]);

    const avgData = getAverageAgeByGenderData(sampleUsers);
    expect(
      avgData.map((d) => ({ gender: d.gender, averageAge: d.averageAge })),
    ).toEqual([
      { gender: 'Masculino', averageAge: 40 },
      { gender: 'Feminino', averageAge: 28 },
    ]);
  });

  it('agrupa e ordena usuarios por empresa em ordem decrescente', () => {
    expect(getCompanyChartData(sampleUsers)).toEqual([
      { company: 'Alpha Corp', count: 2 },
      { company: 'Beta Labs', count: 1 },
    ]);
  });
});
