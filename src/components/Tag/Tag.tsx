import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type TagScheme = 'brand' | 'danger' | 'positive' | 'warning' | 'neutral';
export type TagVariant = 'primary' | 'secondary';

export interface TagProps {
  scheme?: TagScheme;
  variant?: TagVariant;
  children: React.ReactNode;
  onRemove?: () => void;
  style?: React.CSSProperties;
  className?: string;
}

const schemeMap: Record<TagScheme, Record<TagVariant, { bg: string; color: string; border: string }>> = {
  brand: {
    primary:   { bg: colorSemantic.brand.default,    color: colorSemantic.brand.onBrand,   border: colorSemantic.brand.default },
    secondary: { bg: colorSemantic.brand.subtle,     color: colorSemantic.brand.text,      border: colorSemantic.brand.border },
  },
  danger: {
    primary:   { bg: colorSemantic.danger.default,   color: colorSemantic.danger.on,       border: colorSemantic.danger.default },
    secondary: { bg: colorSemantic.danger.subtle,    color: colorSemantic.danger.text,     border: colorSemantic.danger.border },
  },
  positive: {
    primary:   { bg: colorSemantic.positive.default, color: colorSemantic.positive.on,     border: colorSemantic.positive.default },
    secondary: { bg: colorSemantic.positive.subtle,  color: colorSemantic.positive.text,   border: colorSemantic.positive.border },
  },
  warning: {
    primary:   { bg: colorSemantic.warning.default,  color: colorSemantic.warning.on,      border: colorSemantic.warning.default },
    secondary: { bg: colorSemantic.warning.subtle,   color: colorSemantic.warning.text,    border: colorSemantic.warning.border },
  },
  neutral: {
    primary:   { bg: colorSemantic.secondary.default, color: colorSemantic.secondary.onSecondary, border: colorSemantic.secondary.default },
    secondary: { bg: colorSemantic.surface.base.raised, color: colorSemantic.text.neutral.default, border: colorSemantic.border.neutral.default },
  },
};

export const Tag: React.FC<TagProps> = ({
  scheme = 'neutral',
  variant = 'secondary',
  children,
  onRemove,
  style,
  className,
}) => {
  const colors = schemeMap[scheme][variant];

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: space[100],
        padding: `${space[50]}px ${space[200]}px`,
        borderRadius: radius.full,
        border: `1px solid ${colors.border}`,
        backgroundColor: colors.bg,
        color: colors.color,
        fontSize: 12,
        fontWeight: 500,
        lineHeight: '20px',
        fontFamily: 'Inter, system-ui, sans-serif',
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label="Remove"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            color: 'inherit',
            lineHeight: 1,
            opacity: 0.7,
          }}
        >
          ×
        </button>
      )}
    </span>
  );
};

Tag.displayName = 'Tag';
