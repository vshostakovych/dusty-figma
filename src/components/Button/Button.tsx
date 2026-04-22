import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type ButtonVariant = 'primary' | 'neutral' | 'subtle';
export type ButtonSize = 'medium' | 'small';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const styles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space[100],
    border: `1px solid transparent`,
    borderRadius: radius.m,
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
    outline: 'none',
    textDecoration: 'none',
    whiteSpace: 'nowrap' as const,
  },
  size: {
    medium: { fontSize: 14, lineHeight: '22px', padding: `${space[200]}px ${space[400]}px` },
    small:  { fontSize: 12, lineHeight: '20px', padding: `${space[150]}px ${space[300]}px` },
  },
  variant: {
    primary: {
      default: {
        backgroundColor: colorSemantic.brand.default,
        color: colorSemantic.brand.onBrand,
        borderColor: colorSemantic.brand.default,
      },
      hover: {
        backgroundColor: colorSemantic.brand.hover,
        borderColor: colorSemantic.brand.hover,
      },
      disabled: {
        backgroundColor: colorSemantic.disabled.background,
        color: colorSemantic.disabled.text,
        borderColor: colorSemantic.disabled.background,
        cursor: 'not-allowed',
      },
    },
    neutral: {
      default: {
        backgroundColor: colorSemantic.secondary.default,
        color: colorSemantic.secondary.onSecondary,
        borderColor: colorSemantic.secondary.default,
      },
      hover: {
        backgroundColor: colorSemantic.secondary.hover,
        borderColor: colorSemantic.secondary.hover,
      },
      disabled: {
        backgroundColor: colorSemantic.disabled.background,
        color: colorSemantic.disabled.text,
        borderColor: colorSemantic.disabled.background,
        cursor: 'not-allowed',
      },
    },
    subtle: {
      default: {
        backgroundColor: 'transparent',
        color: colorSemantic.text.neutral.default,
        borderColor: colorSemantic.border.neutral.default,
      },
      hover: {
        backgroundColor: colorSemantic.surface.base.raised,
        borderColor: colorSemantic.border.neutral.strong,
      },
      disabled: {
        backgroundColor: 'transparent',
        color: colorSemantic.disabled.text,
        borderColor: colorSemantic.disabled.border,
        cursor: 'not-allowed',
      },
    },
  },
} as const;

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'medium', disabled, style, children, ...props }, ref) => {
    const [hovered, setHovered] = React.useState(false);

    const variantStyles = styles.variant[variant];
    const stateStyle = disabled
      ? variantStyles.disabled
      : hovered
      ? { ...variantStyles.default, ...variantStyles.hover }
      : variantStyles.default;

    return (
      <button
        ref={ref}
        disabled={disabled}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          ...styles.base,
          ...styles.size[size],
          ...stateStyle,
          ...style,
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
