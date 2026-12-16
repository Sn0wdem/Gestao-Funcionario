import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../ThemeProvider';
import { AuthContext, type AuthContextValue } from '../../hooks/authContext';
import type { User } from '../../types/user';
import { DashboardPage } from '../../pages/Dashboard';
import { LoginPage } from '../../pages/Login';
import { UserDetailPage } from '../../pages/UserDetail';

const mockRefetch = vi.fn();

const MOCK_USERS: User[] = [
  {
    id: 1,
    firstName: 'Emily',
    lastName: 'Johnson',
    maidenName: 'Smith',
    age: 28,
    gender: 'female',
    email: 'emily.johnson@x.dummyjson.com',
    phone: '+81 965-431-3024',
    username: 'emilys',
    birthDate: '1996-5-30',
    image: '',
    bloodGroup: 'O-',
    height: 193.24,
    weight: 63.16,
    eyeColor: 'Green',
    hair: { color: 'Brown', type: 'Curly' },
    university: 'University of Wisconsin--Madison',
    address: {
      address: '626 Main Street',
      city: 'Phoenix',
      state: 'Mississippi',
      stateCode: 'MS',
      postalCode: '29112',
      coordinates: { lat: -77.16213, lng: -92.084824 },
      country: 'United States',
    },
    bank: {
      cardNumber: '4532015112835678',
      cardType: 'Elo',
      cardExpire: '03/26',
      currency: 'CNY',
      iban: 'YPUXISVNQVETBJNSFRWRRNWME',
    },
    company: {
      name: 'Dooley, Kozey and Cronin',
      title: 'Sales Manager',
      department: 'Engineering',
      address: {
        address: '263 Tenth Street',
        city: 'San Francisco',
        state: 'Wisconsin',
        stateCode: 'WI',
        postalCode: '37657',
        coordinates: { lat: 71.814525, lng: -161.150263 },
        country: 'United States',
      },
    },
    role: 'admin',
  },
  {
    id: 2,
    firstName: 'Michael',
    lastName: 'Williams',
    maidenName: '',
    age: 35,
    gender: 'male',
    email: 'michael.williams@x.dummyjson.com',
    phone: '+49 258-627-6644',
    username: 'michaelw',
    birthDate: '1989-8-10',
    image: '',
    bloodGroup: 'B+',
    height: 186.22,
    weight: 76.32,
    eyeColor: 'Red',
    hair: { color: 'Green', type: 'Straight' },
    university: 'Ohio State University',
    address: {
      address: '385 Fifth Street',
      city: 'Houston',
      state: 'Alabama',
      stateCode: 'AL',
      postalCode: '38807',
      coordinates: { lat: 22.815468, lng: 115.608581 },
      country: 'United States',
    },
    bank: {
      cardNumber: '5412015112839012',
      cardType: 'Mastercard',
      cardExpire: '09/29',
      currency: 'USD',
      iban: 'US00002',
    },
    company: {
      name: 'Spinka - Dickinson',
      title: 'Support Specialist',
      department: 'Support',
      address: {
        address: '395 Main Street',
        city: 'Los Angeles',
        state: 'New Hampshire',
        stateCode: 'NH',
        postalCode: '73442',
        coordinates: { lat: 79.098326, lng: -119.624845 },
        country: 'United States',
      },
    },
    role: 'user',
  },
];

vi.mock('../../hooks/useUsers', () => ({
  useUsers: () => ({
    users: MOCK_USERS,
    loading: false,
    error: null,
    refetch: mockRefetch,
  }),
}));

function makeAuthValue(
  overrides: Partial<AuthContextValue> = {},
): AuthContextValue {
  return {
    userEmail: 'gestor@empresa.com',
    isAuthenticated: true,
    login: vi.fn(),
    logout: vi.fn(),
    ...overrides,
  };
}

describe('UI integration flows', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('validates only that email and password are filled on LoginPage and navigates to Dashboard', async () => {
    const user = userEvent.setup();
    const login = vi.fn();

    render(
      <ThemeProvider>
        <AuthContext.Provider
          value={makeAuthValue({
            userEmail: null,
            isAuthenticated: false,
            login,
          })}
        >
          <MemoryRouter initialEntries={['/login']}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<div>Dashboard Route</div>} />
            </Routes>
          </MemoryRouter>
        </AuthContext.Provider>
      </ThemeProvider>,
    );

    // Empty submission shows required field errors
    await user.click(screen.getByRole('button', { name: /^entrar$/i }));
    expect(screen.getByText(/^informe seu e-mail\.$/i)).toBeInTheDocument();
    expect(screen.getByText(/^informe sua senha\.$/i)).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();

    // Any non-empty email and password logs in and navigates to dashboard
    await user.type(screen.getByLabelText(/e-mail/i), 'usuario-demo');
    await user.type(screen.getByLabelText(/^senha$/i), '1234');
    await user.click(screen.getByRole('button', { name: /^entrar$/i }));

    expect(login).toHaveBeenCalledWith('usuario-demo');
    expect(await screen.findByText('Dashboard Route')).toBeInTheDocument();
  });

  it('renders all 11 separate desktop table columns, filters employees, and toggles dark mode', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <AuthContext.Provider value={makeAuthValue()}>
          <MemoryRouter initialEntries={['/dashboard?gender=female&scope=filtered']}>
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
          </MemoryRouter>
        </AuthContext.Provider>
      </ThemeProvider>,
    );

    // Verify all 11 required table column headers exist separately
    const expectedHeaders = [
      'Foto',
      'Nome',
      'Username',
      'Email',
      'Telefone',
      'Empresa',
      'Cargo',
      'Cidade',
      'Estado',
      'Sexo',
      'Idade',
    ];
    for (const header of expectedHeaders) {
      expect(
        screen.getByRole('columnheader', { name: new RegExp(`^${header}$`, 'i') }),
      ).toBeInTheDocument();
    }

    // Restores URL params (?gender=female&scope=filtered)
    expect(
      screen.getByRole('button', { name: /remover filtro sexo: feminino/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /recorte filtrado \(1\)/i }),
    ).toHaveAttribute('aria-pressed', 'true');

    // Removing the chip restores all 2 employees
    await user.click(
      screen.getByRole('button', { name: /remover filtro sexo: feminino/i }),
    );
    expect(
      screen.queryByRole('button', { name: /remover filtro sexo: feminino/i }),
    ).not.toBeInTheDocument();
    expect(screen.getAllByText(/michael williams/i).length).toBeGreaterThan(0);

    // Pressing '/' focuses the search input
    await user.keyboard('/');
    expect(screen.getByLabelText(/pesquisar funcionários/i)).toHaveFocus();

    // Toggling Dark Mode from Header updates html.dark
    const themeBtn = screen.getByRole('button', {
      name: /ativar modo escuro/i,
    });
    await user.click(themeBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('opens UserDetailsModal with Banco field and masked card, copies email, and closes on Escape', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(
      <ThemeProvider>
        <AuthContext.Provider value={makeAuthValue()}>
          <MemoryRouter initialEntries={['/dashboard']}>
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/users/:id" element={<UserDetailPage />} />
            </Routes>
          </MemoryRouter>
        </AuthContext.Provider>
      </ThemeProvider>,
    );

    const detailsButtons = screen.getAllByRole('button', {
      name: /ver detalhes de emily johnson/i,
    });
    await user.click(detailsButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('**** **** **** 5678')).toBeInTheDocument();
    expect(screen.getByText(/^banco$/i)).toBeInTheDocument();
    expect(screen.getByText(/não informado pela api/i)).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /copiar e-mail do funcionário/i }),
    );
    expect(writeText).toHaveBeenCalledWith('emily.johnson@x.dummyjson.com');
    expect(screen.getByText(/copiado!/i)).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('navigates from modal to dedicated UserDetailPage with complete details', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <AuthContext.Provider value={makeAuthValue()}>
          <MemoryRouter initialEntries={['/dashboard']}>
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/users/:id" element={<UserDetailPage />} />
            </Routes>
          </MemoryRouter>
        </AuthContext.Provider>
      </ThemeProvider>,
    );

    const detailsButtons = screen.getAllByRole('button', {
      name: /ver detalhes de emily johnson/i,
    });
    await user.click(detailsButtons[0]);

    await user.click(
      screen.getByRole('link', { name: /abrir página de detalhes/i }),
    );

    expect(
      screen.getByRole('heading', { name: /emily johnson/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('**** **** **** 5678')).toBeInTheDocument();
    expect(screen.getByText(/não informado pela api/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /voltar para o dashboard/i }),
    ).toBeInTheDocument();
  });
});
