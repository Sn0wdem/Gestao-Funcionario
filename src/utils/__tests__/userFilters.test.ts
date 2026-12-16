import { describe, expect, it } from 'vitest';
import type { User } from '../../types/user';
import { INITIAL_USER_FILTERS, filterAndSortUsers } from '../userFilters';

function makeUser(
  id: number,
  firstName: string,
  lastName: string,
  age: number,
  gender: 'male' | 'female',
  email: string,
  companyName: string,
  city: string,
  state: string,
): User {
  return {
    id,
    firstName,
    lastName,
    maidenName: '',
    age,
    gender,
    email,
    phone: '000',
    username: firstName.toLowerCase(),
    birthDate: '1995-1-1',
    image: '',
    bloodGroup: 'A+',
    height: 170,
    weight: 70,
    eyeColor: 'Brown',
    hair: { color: 'Black', type: 'Straight' },
    university: 'Uni',
    address: {
      address: 'Rua 1',
      city,
      state,
      stateCode: 'ST',
      postalCode: '00000',
      coordinates: { lat: 0, lng: 0 },
      country: 'USA',
    },
    bank: {
      cardExpire: '01/28',
      cardNumber: '1111222233334444',
      cardType: 'Visa',
      currency: 'USD',
      iban: 'US00',
    },
    company: {
      department: 'Tech',
      name: companyName,
      title: 'Engineer',
      address: {
        address: 'Rua 2',
        city,
        state,
        stateCode: 'ST',
        postalCode: '00000',
        coordinates: { lat: 0, lng: 0 },
        country: 'USA',
      },
    },
    role: 'user',
  };
}

const users: User[] = [
  makeUser(1, 'Emily', 'Johnson', 29, 'female', 'emily@acme.com', 'Acme Corp', 'Phoenix', 'Mississippi'),
  makeUser(2, 'Michael', 'Williams', 38, 'male', 'michael@beta.com', 'Beta Inc', 'Austin', 'Texas'),
  makeUser(3, 'Sophia', 'Brown', 22, 'female', 'sophia@acme.com', 'Acme Corp', 'Dallas', 'Texas'),
  makeUser(4, 'Daniel', 'Davis', 50, 'male', 'daniel@gamma.com', 'Gamma LLC', 'Boston', 'Massachusetts'),
];

describe('filterAndSortUsers', () => {
  it('pesquisa por nome, sobrenome, e-mail e empresa sem diferenciar maiusculas', () => {
    expect(
      filterAndSortUsers(users, { ...INITIAL_USER_FILTERS, search: 'WILLIAMS' }),
    ).toHaveLength(1);
    expect(
      filterAndSortUsers(users, { ...INITIAL_USER_FILTERS, search: 'acme corp' }),
    ).toHaveLength(2);
    expect(
      filterAndSortUsers(users, { ...INITIAL_USER_FILTERS, search: 'daniel@gamma' }),
    ).toHaveLength(1);
  });

  it('aplica multiplos filtros ao mesmo tempo', () => {
    const result = filterAndSortUsers(users, {
      ...INITIAL_USER_FILTERS,
      gender: 'female',
      ageRange: '18-25',
      company: 'Acme Corp',
      state: 'Texas',
    });

    expect(result.map((u) => u.firstName)).toEqual(['Sophia']);
  });

  it('ordena corretamente por idade crescente e decrescente sem mutar o array original', () => {
    const originalOrder = users.map((u) => u.id);

    const asc = filterAndSortUsers(users, {
      ...INITIAL_USER_FILTERS,
      sortBy: 'age',
      sortOrder: 'asc',
    });
    expect(asc.map((u) => u.age)).toEqual([22, 29, 38, 50]);

    const desc = filterAndSortUsers(users, {
      ...INITIAL_USER_FILTERS,
      sortBy: 'age',
      sortOrder: 'desc',
    });
    expect(desc.map((u) => u.age)).toEqual([50, 38, 29, 22]);

    expect(users.map((u) => u.id)).toEqual(originalOrder);
  });

  it('ordena por cidade e empresa', () => {
    const byCity = filterAndSortUsers(users, {
      ...INITIAL_USER_FILTERS,
      sortBy: 'city',
      sortOrder: 'asc',
    });
    expect(byCity.map((u) => u.address.city)).toEqual([
      'Austin',
      'Boston',
      'Dallas',
      'Phoenix',
    ]);
  });
});
