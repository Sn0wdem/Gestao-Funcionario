import { useState, type FormEvent } from 'react';
import {
  BarChart3,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import logoImg from '../../assets/logo.jpeg';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import styles from './LoginPage.module.css';

interface FormErrors {
  email?: string;
  password?: string;
}

interface LocationState {
  from?: { pathname?: string; search?: string };
}

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const locationState = location.state as LocationState | null;
  const redirectTo = locationState?.from?.pathname
    ? `${locationState.from.pathname}${locationState.from.search ?? ''}`
    : '/dashboard';

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!email.trim()) {
      nextErrors.email = 'Informe seu e-mail.';
    }

    if (!password.trim()) {
      nextErrors.password = 'Informe sua senha.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    login(email);
    navigate(redirectTo, { replace: true });
  }

  return (
    <main className={styles.page}>
      <aside className={styles.brandPanel} aria-label="Apresentação do painel">
        <div className={styles.brandPanelInner}>
          <div className={styles.brandLockup}>
            <span className={styles.brandLogoFrame}>
              <img
                src={logoImg}
                alt="Logo Gestão de Funcionários"
                className={styles.logoImage}
              />
            </span>
            <span className={styles.brandName}>Gestão de Funcionários</span>
          </div>

          <div className={styles.heroBlock}>
            <p className={styles.eyebrow}>Painel de Gestão de Equipe</p>
            <h2 className={styles.heroTitle}>
              Inteligência de equipe e indicadores em uma interface clara.
            </h2>
            <p className={styles.heroLead}>
              Acompanhe métricas demográficas, filtre colaboradores em tempo real e consulte dados detalhados com agilidade em qualquer tela.
            </p>

            <ul className={styles.featureList}>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <BarChart3 size={17} />
                </span>
                <div>
                  <strong className={styles.featureTitle}>
                    Gráficos com filtro cruzado
                  </strong>
                  <p className={styles.featureDesc}>
                    Clique em empresas ou faixas para refinar a equipe instantaneamente.
                  </p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <SlidersHorizontal size={17} />
                </span>
                <div>
                  <strong className={styles.featureTitle}>
                    Buscas sincronizadas na URL
                  </strong>
                  <p className={styles.featureDesc}>
                    Compartilhe recortes exatos ou exporte relatórios em CSV com um clique.
                  </p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.featureIcon} aria-hidden="true">
                  <ShieldCheck size={17} />
                </span>
                <div>
                  <strong className={styles.featureTitle}>
                    Privacidade e acesso em qualquer tela
                  </strong>
                  <p className={styles.featureDesc}>
                    Cartões mascarados, detalhes completos dos funcionários e suporte PWA offline.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className={styles.brandFooter}>
            <span>Dashboard Corporativo · API DummyJSON</span>
          </div>
        </div>
      </aside>

      <div className={styles.formPanel}>
        <button
          type="button"
          className={styles.themeCornerButton}
          onClick={toggleTheme}
          aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          title={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        >
          {isDark ? (
            <Sun size={17} aria-hidden="true" />
          ) : (
            <Moon size={17} aria-hidden="true" />
          )}
          <span>{isDark ? 'Modo claro' : 'Modo escuro'}</span>
        </button>

        <section className={styles.card} aria-labelledby="login-title">
          <div className={styles.header}>
            <div className={styles.iconBadge}>
              <img
                src={logoImg}
                alt="Logo Gestão de Funcionários"
                className={styles.logoImage}
              />
            </div>
            <h1 id="login-title" className={styles.title}>
              Gestão de Funcionários
            </h1>
            <p className={styles.subtitle}>
              Informe seu e-mail e senha para acessar o Dashboard.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                E-mail
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <Mail size={17} />
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nome@empresa.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`${styles.input} ${
                    errors.email ? styles.inputError : ''
                  }`}
                />
              </div>
              {errors.email && (
                <span id="email-error" className={styles.errorMessage} role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="password" className={styles.label}>
                Senha
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon} aria-hidden="true">
                  <Lock size={17} />
                </span>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'password-error' : undefined
                  }
                  className={`${styles.input} ${styles.inputWithToggle} ${
                    errors.password ? styles.inputError : ''
                  }`}
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && (
                <span
                  id="password-error"
                  className={styles.errorMessage}
                  role="alert"
                >
                  {errors.password}
                </span>
              )}
            </div>

            <button type="submit" className={styles.submitButton}>
              Entrar
            </button>
          </form>

          <p className={styles.helperNote}>
            Acesso de demonstração: basta preencher os campos de e-mail e senha para entrar no painel.
          </p>
        </section>
      </div>
    </main>
  );
}
