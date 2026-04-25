import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export interface MenuItemProps {
  label: string;
  description?: string;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  shortcut?: string;
  disabled?: boolean;
  destructive?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const MenuItem: React.FC<MenuItemProps> = ({
  label,
  description,
  icon,
  trailingIcon,
  shortcut,
  disabled,
  destructive,
  onClick,
  style,
}) => {
  const [hovered, setHovered] = React.useState(false);
  const textColor = destructive
    ? colorSemantic.danger.text
    : disabled
    ? colorSemantic.disabled.text
    : colorSemantic.text.neutral.default;

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={!disabled ? onClick : undefined}
      onMouseEnter={() => !disabled && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        gap: space[200],
        padding: `${space[200]}px ${space[300]}px`,
        background: hovered ? colorSemantic.surface.base.raised : 'none',
        border: 'none',
        borderRadius: radius.s,
        cursor: disabled ? 'not-allowed' : 'pointer',
        textAlign: 'left',
        fontFamily: 'Inter, system-ui, sans-serif',
        ...style,
      }}
    >
      {icon && (
        <span style={{ color: destructive ? colorSemantic.danger.default : colorSemantic.icon.neutral.subtle, flexShrink: 0, display: 'flex' }}>
          {icon}
        </span>
      )}
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 14, fontWeight: 400, lineHeight: '22px', color: textColor }}>
          {label}
        </span>
        {description && (
          <span style={{ display: 'block', fontSize: 12, lineHeight: '20px', color: colorSemantic.text.neutral.subtle }}>
            {description}
          </span>
        )}
      </span>
      {shortcut && (
        <kbd style={{
          fontSize: 11,
          color: colorSemantic.text.neutral.muted,
          fontFamily: 'inherit',
          fontWeight: 400,
          background: 'none',
          border: 'none',
          padding: 0,
        }}>
          {shortcut}
        </kbd>
      )}
      {trailingIcon && (
        <span style={{ color: colorSemantic.icon.neutral.subtle, flexShrink: 0, display: 'flex' }}>
          {trailingIcon}
        </span>
      )}
    </button>
  );
};

export interface MenuSeparatorProps {
  style?: React.CSSProperties;
}

export const MenuSeparator: React.FC<MenuSeparatorProps> = ({ style }) => (
  <div
    role="separator"
    style={{
      height: 1,
      backgroundColor: colorSemantic.divider.default,
      margin: `${space[100]}px 0`,
      ...style,
    }}
  />
);

export interface MenuHeadingProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const MenuHeading: React.FC<MenuHeadingProps> = ({ children, style }) => (
  <div style={{
    padding: `${space[100]}px ${space[300]}px`,
    fontSize: 11,
    fontWeight: 600,
    lineHeight: '16px',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: colorSemantic.text.neutral.muted,
    fontFamily: 'Inter, system-ui, sans-serif',
    ...style,
  }}>
    {children}
  </div>
);

export interface MenuProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export const Menu: React.FC<MenuProps> = ({ children, style, className }) => (
  <div
    role="menu"
    className={className}
    style={{
      display: 'flex',
      flexDirection: 'column',
      padding: space[100],
      backgroundColor: colorSemantic.surface.base.page,
      border: `1px solid ${colorSemantic.border.neutral.subtle}`,
      borderRadius: radius.m,
      boxShadow: `0 8px 24px ${colorSemantic.overlay.dark.soft}`,
      minWidth: 200,
      ...style,
    }}
  >
    {children}
  </div>
);

Menu.displayName = 'Menu';
MenuItem.displayName = 'MenuItem';
MenuSeparator.displayName = 'MenuSeparator';
MenuHeading.displayName = 'MenuHeading';
