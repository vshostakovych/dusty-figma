import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type IconButtonVariant = 'primary' | 'neutral' | 'subtle';
export type IconButtonSize = 'medium' | 'small';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  label: string;
  children: React.ReactNode;
}

const sizeMap = {
  medium: { width: 40, height: 40, padding: space[200] },
  small:  { width: 32, height: 32, padding: space[150] },
} as const;

const variantMap = {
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
      color: colorSemantic.disabled.icon,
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
      color: colorSemantic.disabled.icon,
      borderColor: colorSemantic.disabled.background,
      cursor: 'not-allowed',
    },
  },
  subtle: {
    default: {
      backgroundColor: 'transparent',
      color: colorSemantic.icon.neutral.default,
      borderColor: colorSemantic.border.neutral.default,
    },
    hover: {
      backgroundColor: colorSemantic.surface.base.raised,
      borderColor: colorSemantic.border.neutral.strong,
    },
    disabled: {
      backgroundColor: 'transparent',
      color: colorSemantic.disabled.icon,
      borderColor: colorSemantic.disabled.border,
      cursor: 'not-allowed',
    },
  },
} as const;

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant = 'primary', size = 'medium', disabled, label, style, children, ...props }, ref) => {
    const [hovered, setHovered] = React.useState(false);

    const variantStyles = variantMap[variant];
    const sizeStyles = sizeMap[size];
    const stateStyle = disabled
      ? variantStyles.disabled
      : hovered
      ? { ...variantStyles.default, ...variantStyles.hover }
      : variantStyles.default;

    return (
      <button
        ref={ref}
        disabled={disabled}
        aria-label={label}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: sizeStyles.width,
          height: sizeStyles.height,
          padding: sizeStyles.padding,
          border: '1px solid transparent',
          borderRadius: radius.m,
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease',
          outline: 'none',
          flexShrink: 0,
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

IconButton.displayName = 'IconButton';
