import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: React.ReactNode;
  placement?: TooltipPlacement;
  children: React.ReactElement;
  style?: React.CSSProperties;
}

const placementStyles: Record<TooltipPlacement, React.CSSProperties> = {
  top:    { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: space[100] },
  bottom: { top: '100%',   left: '50%', transform: 'translateX(-50%)', marginTop: space[100] },
  left:   { right: '100%', top: '50%',  transform: 'translateY(-50%)', marginRight: space[100] },
  right:  { left: '100%',  top: '50%',  transform: 'translateY(-50%)', marginLeft: space[100] },
};

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  placement = 'top',
  children,
  style,
}) => {
  const [visible, setVisible] = React.useState(false);

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            ...placementStyles[placement],
            backgroundColor: colorSemantic.surface.base.inverse,
            color: colorSemantic.text.on.inverse,
            padding: `${space[100]}px ${space[200]}px`,
            borderRadius: radius.s,
            fontSize: 12,
            fontWeight: 400,
            lineHeight: '20px',
            fontFamily: 'Inter, system-ui, sans-serif',
            whiteSpace: 'nowrap',
            zIndex: 1100,
            pointerEvents: 'none',
            ...style,
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
};

Tooltip.displayName = 'Tooltip';
