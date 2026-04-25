import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showEdges?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

const PageButton: React.FC<{
  page: number;
  isActive: boolean;
  isDisabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ isActive, isDisabled, onClick, children }) => {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      onMouseEnter={() => !isDisabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-current={isActive ? 'page' : undefined}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 36,
        height: 36,
        padding: `0 ${space[200]}px`,
        borderRadius: radius.m,
        border: isActive ? `1px solid ${colorSemantic.brand.default}` : '1px solid transparent',
        backgroundColor: isActive
          ? colorSemantic.brand.default
          : hovered && !isDisabled
          ? colorSemantic.surface.base.raised
          : 'transparent',
        color: isActive
          ? colorSemantic.brand.onBrand
          : isDisabled
          ? colorSemantic.disabled.text
          : colorSemantic.text.neutral.default,
        fontSize: 14,
        fontWeight: isActive ? 600 : 400,
        fontFamily: 'Inter, system-ui, sans-serif',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        transition: 'background-color 0.15s ease',
      }}
    >
      {children}
    </button>
  );
};

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  showEdges = false,
  style,
  className,
}) => {
  const getPages = (): (number | 'gap')[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | 'gap')[] = [1];
    if (currentPage > 3) pages.push('gap');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push('gap');
    pages.push(totalPages);
    return pages;
  };

  return (
    <nav aria-label="Pagination" className={className} style={{ display: 'flex', alignItems: 'center', gap: space[100], ...style }}>
      <PageButton
        page={currentPage - 1}
        isActive={false}
        isDisabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← Prev
      </PageButton>
      {getPages().map((p, idx) =>
        p === 'gap' ? (
          <span key={`gap-${idx}`} style={{ padding: `0 ${space[100]}px`, color: colorSemantic.text.neutral.muted }}>…</span>
        ) : (
          <PageButton
            key={p}
            page={p}
            isActive={p === currentPage}
            onClick={() => onPageChange(p)}
          >
            {p}
          </PageButton>
        )
      )}
      <PageButton
        page={currentPage + 1}
        isActive={false}
        isDisabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next →
      </PageButton>
    </nav>
  );
};

Pagination.displayName = 'Pagination';
