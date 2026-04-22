import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type CardVariant = 'default' | 'outline' | 'filled';

export interface CardProps {
  variant?: CardVariant;
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  children,
  onClick,
  style,
  className,
}) => {
  const [hovered, setHovered] = React.useState(false);
  const isInteractive = Boolean(onClick);

  const bgMap: Record<CardVariant, string> = {
    default: colorSemantic.surface.base.page,
    outline: colorSemantic.surface.base.page,
    filled: colorSemantic.surface.base.raised,
  };

  return (
    <div
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onMouseEnter={() => isInteractive && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={isInteractive ? e => e.key === 'Enter' && onClick?.() : undefined}
      className={className}
      style={{
        backgroundColor: bgMap[variant],
        border: `1px solid ${colorSemantic.border.neutral.subtle}`,
        borderRadius: radius.xl,
        padding: space[600],
        boxShadow: hovered && isInteractive ? `0 4px 16px ${colorSemantic.overlay.dark.soft}` : 'none',
        cursor: isInteractive ? 'pointer' : 'default',
        transition: 'box-shadow 0.15s ease',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

Card.displayName = 'Card';
