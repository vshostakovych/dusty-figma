import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type NotificationVariant = 'message' | 'alert';
export type NotificationScheme = 'positive' | 'warning' | 'danger' | 'info' | 'neutral';

export interface NotificationProps {
  variant?: NotificationVariant;
  scheme?: NotificationScheme;
  title?: string;
  description?: string;
  onClose?: () => void;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

const schemeStyles: Record<NotificationScheme, { bg: string; border: string; titleColor: string; textColor: string; iconColor: string }> = {
  positive: {
    bg: colorSemantic.positive.subtle,
    border: colorSemantic.positive.border,
    titleColor: colorSemantic.positive.text,
    textColor: colorSemantic.positive.text,
    iconColor: colorSemantic.icon.status.positive,
  },
  warning: {
    bg: colorSemantic.warning.subtle,
    border: colorSemantic.warning.border,
    titleColor: colorSemantic.warning.text,
    textColor: colorSemantic.warning.text,
    iconColor: colorSemantic.icon.status.warning,
  },
  danger: {
    bg: colorSemantic.danger.subtle,
    border: colorSemantic.danger.border,
    titleColor: colorSemantic.danger.text,
    textColor: colorSemantic.danger.text,
    iconColor: colorSemantic.icon.status.danger,
  },
  info: {
    bg: colorSemantic.info.subtle,
    border: colorSemantic.info.border,
    titleColor: colorSemantic.info.text,
    textColor: colorSemantic.info.text,
    iconColor: colorSemantic.icon.status.info,
  },
  neutral: {
    bg: colorSemantic.surface.base.raised,
    border: colorSemantic.border.neutral.default,
    titleColor: colorSemantic.text.neutral.default,
    textColor: colorSemantic.text.neutral.subtle,
    iconColor: colorSemantic.icon.neutral.default,
  },
};

export const Notification: React.FC<NotificationProps> = ({
  variant = 'alert',
  scheme = 'neutral',
  title,
  description,
  onClose,
  actions,
  icon,
  style,
  className,
}) => {
  const colors = schemeStyles[scheme];

  return (
    <div
      role={variant === 'alert' ? 'alert' : 'status'}
      className={className}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: space[300],
        padding: `${space[300]}px ${space[400]}px`,
        borderRadius: radius.m,
        border: `1px solid ${colors.border}`,
        backgroundColor: colors.bg,
        fontFamily: 'Inter, system-ui, sans-serif',
        ...style,
      }}
    >
      {icon && (
        <span style={{ color: colors.iconColor, flexShrink: 0, lineHeight: 1, paddingTop: 2 }}>
          {icon}
        </span>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <p style={{
            margin: 0,
            fontSize: 14,
            fontWeight: 600,
            lineHeight: '22px',
            color: colors.titleColor,
          }}>
            {title}
          </p>
        )}
        {description && (
          <p style={{
            margin: title ? `${space[50]}px 0 0` : 0,
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '22px',
            color: colors.textColor,
          }}>
            {description}
          </p>
        )}
        {actions && (
          <div style={{ display: 'flex', gap: space[200], marginTop: space[200] }}>
            {actions}
          </div>
        )}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss notification"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            color: colors.iconColor,
            flexShrink: 0,
            lineHeight: 1,
            fontSize: 18,
            opacity: 0.7,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
};

Notification.displayName = 'Notification';
