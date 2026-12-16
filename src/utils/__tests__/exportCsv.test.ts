import { describe, expect, it } from 'vitest';
import type { User } from '../../types/user';
import { buildUsersCsv } from '../exportCsv';

const mockUser: User = {
  id: 1,
  firstName: 'Emily',
  lastName: 'Johnson',
  maidenName: 'Smith',
  age: 29,
  gender: 'female',
  email: 'emily.johnson@x.dummyjson.com',
  phone: '+81 965-431-3024',
  username: 'emilys',
  birthDate: '1996-5-30',
  image: '',
  bloodGroup: 'O-',
  height: 170,
  weight: 62,
  eyeColor: 'Brown',
  hair: { color: 'Black', type: 'Straight' },
  university: 'University of Wisconsin--Madison',
  address: {
    address: '626 Main Street',
    city: 'Phoenix',
    state: 'Mississippi',
    stateCode: 'MS',
    postalCode: '29112',
    coordinates: { lat: -77.162, lng: -92.084 },
    country: 'United States',
  },
  bank: {
    cardExpire: '05/28',
    cardNumber: '3693233511855044',
    cardType: 'Visa',
    currency: 'USD',
    iban: 'US110000',
  },
  company: {
    department: 'Engineering',
    name: 'Dooley; Kozey "Tech"',
    title: 'Sales Manager',
    address: {
      address: '263 Tenth Street',
      city: 'San Francisco',
      state: 'Wisconsin',
      stateCode: 'WI',
      postalCode: '37657',
      coordinates: { lat: 71.814, lng: -161.15 },
      country: 'United States',
    },
  },
  role: 'admin',
};

describe('buildUsersCsv', () => {
  it('gera cabecalho e linhas formatadas em pt-BR escapando delimitador e aspas', () => {
    const csv = buildUsersCsv([mockUser]);
    const lines = csv.split('\r\n');

    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain('Nome;Username;E-mail;Telefone;Empresa');
    expect(lines[1]).toContain('Emily Johnson;emilys');
    expect(lines[1]).toContain('"Dooley; Kozey ""Tech"""');
    expect(lines[1]).toContain('Phoenix;Mississippi;Feminino;29;30/05/1996');
  });

  it('nao inclui numero de cartao de credito ou dados bancarios no CSV', () => {
    const csv = buildUsersCsv([mockUser]);
    expect(csv).not.toContain('3693233511855044');
    expect(csv).not.toContain('5044');
    expect(csv).not.toContain('US110000');
  });
});
