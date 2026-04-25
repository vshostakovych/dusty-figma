import React from 'react';
import { colorSemantic } from '../../tokens/colors';

export type DividerVariant = 'default' | 'subtle' | 'strong' | 'inverse';
export type DividerOrientation = 'horizontal' | 'vertical';

export interface DividerProps {
  variant?: DividerVariant;
  orientation?: DividerOrientation;
  style?: React.CSSProperties;
  className?: string;
}

const variantColors: Record<DividerVariant, string> = {
  default: colorSemantic.divider.default,
  subtle:  colorSemantic.divider.subtle,
  strong:  colorSemantic.divider.strong,
  inverse: colorSemantic.divider.inverse,
};

export const Divider: React.FC<DividerProps> = ({
  variant = 'default',
  orientation = 'horizontal',
  style,
  className,
}) => (
  <hr
    role="separator"
    aria-orientation={orientation}
    className={className}
    style={{
      border: 'none',
      borderTop: orientation === 'horizontal' ? `1px solid ${variantColors[variant]}` : 'none',
      borderLeft: orientation === 'vertical' ? `1px solid ${variantColors[variant]}` : 'none',
      margin: 0,
      width: orientation === 'vertical' ? undefined : '100%',
      height: orientation === 'vertical' ? '100%' : undefined,
      alignSelf: orientation === 'vertical' ? 'stretch' : undefined,
      ...style,
    }}
  />
);

Divider.displayName = 'Divider';
