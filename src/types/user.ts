export interface UserCoordinates {
  lat: number;
  lng: number;
}

export interface UserAddress {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: UserCoordinates;
  country: string;
}

export interface UserCompany {
  department: string;
  name: string;
  title: string;
  address: UserAddress;
}

export interface UserBank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

export interface UserHair {
  color: string;
  type: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: 'male' | 'female' | string;
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: UserHair;
  university: string;
  address: UserAddress;
  bank: UserBank;
  company: UserCompany;
  role: string;
}

export interface UsersApiResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export type GenderFilter = 'all' | 'male' | 'female';
export type AgeRangeFilter = 'all' | '18-25' | '26-35' | '36-45' | '46+';
export type SortField = 'name' | 'age' | 'company' | 'city';
export type SortOrder = 'asc' | 'desc';
export type MetricsScope = 'all' | 'filtered';

export interface UserFilters {
  search: string;
  gender: GenderFilter;
  ageRange: AgeRangeFilter;
  company: string;
  state: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}
