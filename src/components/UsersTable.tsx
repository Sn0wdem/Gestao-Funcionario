import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Building2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Mail,
  MapPin,
  Phone,
  SearchX,
} from 'lucide-react';
import type { SortField, SortOrder, User } from '../types/user';
import { formatGender, getFullName } from '../utils/formatters';
import { UserAvatar } from './UserAvatar';
import styles from './UsersTable.module.css';

interface UsersTableProps {
  users: User[];
  totalFiltered: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  sortBy: SortField;
  sortOrder: SortOrder;
  onSortHeaderClick: (field: SortField) => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onResetFilters: () => void;
  onSelectUser?: (user: User) => void;
}

export function UsersTable({
  users,
  totalFiltered,
  currentPage,
  totalPages,
  pageSize,
  sortBy,
  sortOrder,
  onSortHeaderClick,
  onPageChange,
  onPageSizeChange,
  onResetFilters,
  onSelectUser,
}: UsersTableProps) {
  function renderSortIcon(field: SortField) {
    if (sortBy !== field) {
      return <ArrowUpDown size={13} aria-hidden="true" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp size={13} aria-hidden="true" />
    ) : (
      <ArrowDown size={13} aria-hidden="true" />
    );
  }

  if (totalFiltered === 0) {
    return (
      <section className={styles.container} aria-live="polite">
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <SearchX size={24} />
          </span>
          <h3 className={styles.emptyTitle}>Nenhum usuário encontrado</h3>
          <p className={styles.emptyText}>
            Nenhum registro corresponde à pesquisa ou aos filtros selecionados.
          </p>
          <button
            type="button"
            className={styles.clearButton}
            onClick={onResetFilters}
          >
            Limpar filtros
          </button>
        </div>
      </section>
    );
  }

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalFiltered);

  return (
    <section className={styles.container} aria-label="Lista de funcionários">
      {/* Desktop Table View (> 1024px) — 11 separate required columns + Details action */}
      <div className={styles.desktopTableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Foto</th>
              <th>
                <button
                  type="button"
                  className={`${styles.sortHeaderButton} ${
                    sortBy === 'name' ? styles.sortHeaderActive : ''
                  }`}
                  onClick={() => onSortHeaderClick('name')}
                >
                  <span>Nome</span>
                  {renderSortIcon('name')}
                </button>
              </th>
              <th>Username</th>
              <th>Email</th>
              <th>Telefone</th>
              <th>
                <button
                  type="button"
                  className={`${styles.sortHeaderButton} ${
                    sortBy === 'company' ? styles.sortHeaderActive : ''
                  }`}
                  onClick={() => onSortHeaderClick('company')}
                >
                  <span>Empresa</span>
                  {renderSortIcon('company')}
                </button>
              </th>
              <th>Cargo</th>
              <th>
                <button
                  type="button"
                  className={`${styles.sortHeaderButton} ${
                    sortBy === 'city' ? styles.sortHeaderActive : ''
                  }`}
                  onClick={() => onSortHeaderClick('city')}
                >
                  <span>Cidade</span>
                  {renderSortIcon('city')}
                </button>
              </th>
              <th>Estado</th>
              <th>Sexo</th>
              <th>
                <button
                  type="button"
                  className={`${styles.sortHeaderButton} ${
                    sortBy === 'age' ? styles.sortHeaderActive : ''
                  }`}
                  onClick={() => onSortHeaderClick('age')}
                >
                  <span>Idade</span>
                  {renderSortIcon('age')}
                </button>
              </th>
              <th className={styles.actionsHeading}>Detalhes</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => {
              const fullName = getFullName(user);
              const isMale = user.gender === 'male';

              return (
                <tr
                  key={user.id}
                  className={onSelectUser ? styles.clickableRow : undefined}
                  onClick={onSelectUser ? () => onSelectUser(user) : undefined}
                >
                  <td>
                    <UserAvatar src={user.image} name={fullName} size="sm" />
                  </td>
                  <td className={styles.nameCell} title={fullName}>
                    {fullName}
                  </td>
                  <td className={styles.usernameCell} title={`@${user.username}`}>
                    @{user.username}
                  </td>
                  <td className={styles.emailCell} title={user.email}>
                    {user.email}
                  </td>
                  <td className={`${styles.secondaryText} ${styles.nowrap}`}>
                    {user.phone}
                  </td>
                  <td className={styles.companyName} title={user.company.name}>
                    {user.company.name}
                  </td>
                  <td className={styles.roleCell} title={user.company.title}>
                    {user.company.title}
                  </td>
                  <td className={styles.nowrap}>{user.address.city}</td>
                  <td className={`${styles.secondaryText} ${styles.nowrap}`}>
                    {user.address.state}
                  </td>
                  <td>
                    <span
                      className={`${styles.genderText} ${
                        isMale ? styles.genderMale : styles.genderFemale
                      }`}
                    >
                      {formatGender(user.gender)}
                    </span>
                  </td>
                  <td className={`${styles.nowrap} ${styles.numericCell}`}>
                    {user.age} anos
                  </td>
                  <td>
                    <div className={styles.rowActions}>
                      <button
                        type="button"
                        className={styles.detailsButton}
                        onClick={(event) => {
                          event.stopPropagation();
                          onSelectUser?.(user);
                        }}
                        aria-label={`Ver detalhes de ${fullName}`}
                        title={`Ver detalhes de ${fullName}`}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Ver</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Tablet & Mobile Card Grid View (<= 1024px) */}
      <div className={styles.cardsGrid} aria-label="Cartões de funcionários">
        {users.map((user) => {
          const fullName = getFullName(user);
          const isMale = user.gender === 'male';

          return (
            <article key={`card-${user.id}`} className={styles.employeeCard}>
              <div
                className={styles.cardHeader}
                onClick={() => onSelectUser?.(user)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectUser?.(user);
                  }
                }}
              >
                <UserAvatar src={user.image} name={fullName} size="md" />
                <div className={styles.cardIdentity}>
                  <h3 className={styles.cardName}>{fullName}</h3>
                  <p className={styles.cardMetaLine}>
                    <span>@{user.username}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        isMale ? styles.genderMale : styles.genderFemale
                      }
                    >
                      {formatGender(user.gender)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={styles.numericCell}>{user.age} anos</span>
                  </p>
                </div>
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.cardDetailRow}>
                  <Building2 size={15} aria-hidden="true" />
                  <span>
                    <strong>{user.company.name}</strong> · {user.company.title}
                  </span>
                </div>
                <div className={styles.cardDetailRow}>
                  <MapPin size={15} aria-hidden="true" />
                  <span>
                    {user.address.city}, {user.address.state}
                  </span>
                </div>
                <div className={styles.cardDetailRow}>
                  <Mail size={15} aria-hidden="true" />
                  <span className={styles.truncate}>{user.email}</span>
                </div>
                <div className={styles.cardDetailRow}>
                  <Phone size={15} aria-hidden="true" />
                  <span>{user.phone}</span>
                </div>
              </div>

              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.cardPrimaryAction}
                  onClick={() => onSelectUser?.(user)}
                  aria-label={`Ver detalhes de ${fullName}`}
                >
                  <Eye size={16} aria-hidden="true" />
                  <span>Detalhes</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className={styles.pagination}>
        <span className={styles.pageInfo}>
          Mostrando <strong>{startIndex}</strong>–<strong>{endIndex}</strong> de{' '}
          <strong>{totalFiltered}</strong> funcionários
        </span>

        <div className={styles.pageControls}>
          <label className={styles.pageSizeLabel}>
            <span>Por página:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className={styles.pageSizeSelect}
              aria-label="Funcionários por página"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </label>

          <div className={styles.navButtons}>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>Anterior</span>
            </button>

            <span className={styles.pageIndicator}>
              <strong>{currentPage}</strong> / <strong>{totalPages}</strong>
            </span>

            <button
              type="button"
              className={styles.pageButton}
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              <span>Próxima</span>
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
