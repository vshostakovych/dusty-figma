import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type ButtonDangerVariant = 'primary' | 'subtle';
export type ButtonDangerSize = 'medium' | 'small';

export interface ButtonDangerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonDangerVariant;
  size?: ButtonDangerSize;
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
    whiteSpace: 'nowrap' as const,
  },
  size: {
    medium: { fontSize: 14, lineHeight: '22px', padding: `${space[200]}px ${space[400]}px` },
    small:  { fontSize: 12, lineHeight: '20px', padding: `${space[150]}px ${space[300]}px` },
  },
  variant: {
    primary: {
      default: {
        backgroundColor: colorSemantic.danger.default,
        color: colorSemantic.danger.on,
        borderColor: colorSemantic.danger.default,
      },
      hover: {
        backgroundColor: colorSemantic.danger.hover,
        borderColor: colorSemantic.danger.hover,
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
        backgroundColor: colorSemantic.danger.subtle,
        color: colorSemantic.danger.text,
        borderColor: colorSemantic.danger.border,
      },
      hover: {
        backgroundColor: colorSemantic.danger.subtle,
        borderColor: colorSemantic.danger.hover,
        color: colorSemantic.danger.hover,
      },
      disabled: {
        backgroundColor: colorSemantic.disabled.surface,
        color: colorSemantic.disabled.text,
        borderColor: colorSemantic.disabled.border,
        cursor: 'not-allowed',
      },
    },
  },
} as const;

export const ButtonDanger = React.forwardRef<HTMLButtonElement, ButtonDangerProps>(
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

ButtonDanger.displayName = 'ButtonDanger';
