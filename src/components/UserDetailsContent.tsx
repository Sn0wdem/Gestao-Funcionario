import { useEffect, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  CreditCard,
  Mail,
  MapPin,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import type { User } from '../types/user';
import { copyToClipboard } from '../utils/clipboard';
import {
  formatBirthDate,
  formatGender,
  formatHeight,
  formatWeight,
} from '../utils/formatters';
import { maskCard } from '../utils/maskCard';
import styles from './UserDetailsModal.module.css';

interface UserDetailsContentProps {
  user: User;
}

export function UserDetailsContent({ user }: UserDetailsContentProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (!copiedField) return;
    const timer = window.setTimeout(() => setCopiedField(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedField]);

  async function handleCopyField(field: 'email' | 'phone', value: string) {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(field);
    }
  }

  return (
    <>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIcon} aria-hidden="true">
            <UserIcon size={17} />
          </span>
          <h3 className={styles.sectionTitle}>Dados pessoais</h3>
        </div>
        <div className={styles.grid}>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Nome</span>
            <span className={styles.itemValue}>{user.firstName || '—'}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Sobrenome</span>
            <span className={styles.itemValue}>{user.lastName || '—'}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Nome de solteiro(a)</span>
            <span className={styles.itemValue}>
              {user.maidenName || 'Não informado'}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Username</span>
            <span className={styles.itemValue}>@{user.username}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Data de nascimento</span>
            <span className={styles.itemValue}>
              {formatBirthDate(user.birthDate)}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Idade</span>
            <span className={styles.itemValue}>{user.age} anos</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Sexo</span>
            <span className={styles.itemValue}>{formatGender(user.gender)}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Tipo sanguíneo</span>
            <span className={styles.itemValue}>{user.bloodGroup || '—'}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Altura</span>
            <span className={styles.itemValue}>{formatHeight(user.height)}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Peso</span>
            <span className={styles.itemValue}>{formatWeight(user.weight)}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Cor dos olhos</span>
            <span className={styles.itemValue}>
              {user.eyeColor || 'Não informada'}
            </span>
          </div>
          <div className={`${styles.item} ${styles.itemFull}`}>
            <span className={styles.itemLabel}>Universidade</span>
            <span className={styles.itemValue}>
              {user.university || 'Não informada'}
            </span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIcon} aria-hidden="true">
            <Mail size={17} />
          </span>
          <h3 className={styles.sectionTitle}>Contato</h3>
        </div>
        <div className={styles.gridTwo}>
          <div className={styles.item}>
            <span className={styles.itemLabel}>E-mail</span>
            <div className={styles.copyableRow}>
              <a href={`mailto:${user.email}`} className={styles.linkValue}>
                {user.email}
              </a>
              <button
                type="button"
                className={`${styles.copyButton} ${
                  copiedField === 'email' ? styles.copyButtonCopied : ''
                }`}
                onClick={() => handleCopyField('email', user.email)}
                aria-label="Copiar e-mail do funcionário"
                title="Copiar e-mail"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Telefone</span>
            <div className={styles.copyableRow}>
              <a href={`tel:${user.phone}`} className={styles.linkValue}>
                {user.phone}
              </a>
              <button
                type="button"
                className={`${styles.copyButton} ${
                  copiedField === 'phone' ? styles.copyButtonCopied : ''
                }`}
                onClick={() => handleCopyField('phone', user.phone)}
                aria-label="Copiar telefone do funcionário"
                title="Copiar telefone"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Username</span>
            <span className={styles.itemValue}>@{user.username}</span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIcon} aria-hidden="true">
            <MapPin size={17} />
          </span>
          <h3 className={styles.sectionTitle}>Endereço</h3>
        </div>
        <div className={styles.grid}>
          <div className={`${styles.item} ${styles.itemFull}`}>
            <span className={styles.itemLabel}>Logradouro</span>
            <span className={styles.itemValue}>
              {user.address.address || 'Não informado'}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Cidade</span>
            <span className={styles.itemValue}>{user.address.city}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Estado</span>
            <span className={styles.itemValue}>
              {user.address.state}
              {user.address.stateCode ? ` (${user.address.stateCode})` : ''}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>CEP</span>
            <span className={styles.itemValue}>
              {user.address.postalCode || '—'}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>País</span>
            <span className={styles.itemValue}>
              {user.address.country || 'Não informado'}
            </span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIcon} aria-hidden="true">
            <Building2 size={17} />
          </span>
          <h3 className={styles.sectionTitle}>Empresa</h3>
        </div>
        <div className={styles.grid}>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Empresa</span>
            <span className={styles.itemValue}>{user.company.name}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Cargo</span>
            <span className={styles.itemValue}>{user.company.title}</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Departamento</span>
            <span className={styles.itemValue}>
              {user.company.department || '—'}
            </span>
          </div>
          <div className={`${styles.item} ${styles.itemFull}`}>
            <span className={styles.itemLabel}>Endereço da empresa</span>
            <span className={styles.itemValue}>
              {user.company.address.address}, {user.company.address.city} -{' '}
              {user.company.address.state}
            </span>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionIcon} aria-hidden="true">
            <CreditCard size={17} />
          </span>
          <h3 className={styles.sectionTitle}>Dados bancários</h3>
        </div>
        <div className={styles.gridTwo}>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Banco</span>
            <span className={styles.itemValue}>Não informado pela API</span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Cartão</span>
            <span className={styles.maskedCard}>
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{maskCard(user.bank.cardNumber)}</span>
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Validade</span>
            <span className={styles.itemValue}>
              {user.bank.cardExpire || '—'}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Bandeira / Tipo</span>
            <span className={styles.itemValue}>
              {user.bank.cardType || '—'}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>Moeda</span>
            <span className={styles.itemValue}>
              {user.bank.currency || '—'}
            </span>
          </div>
          <div className={styles.item}>
            <span className={styles.itemLabel}>IBAN</span>
            <span className={styles.itemValue}>
              {user.bank.iban || 'Não informado'}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
