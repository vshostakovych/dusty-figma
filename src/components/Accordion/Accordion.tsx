import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onToggle?: (open: boolean) => void;
  style?: React.CSSProperties;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  defaultOpen = false,
  open: controlledOpen,
  onToggle,
  style,
}) => {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const toggle = () => {
    const next = !isOpen;
    if (!isControlled) setInternalOpen(next);
    onToggle?.(next);
  };

  return (
    <div
      style={{
        borderBottom: `1px solid ${colorSemantic.divider.default}`,
        ...style,
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={toggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `${space[400]}px 0`,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 16,
          fontWeight: 600,
          lineHeight: '24px',
          color: colorSemantic.text.neutral.default,
          letterSpacing: '-0.01em',
          gap: space[300],
        }}
      >
        <span>{title}</span>
        <span style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 20,
          height: 20,
          flexShrink: 0,
          transition: 'transform 0.2s ease',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          color: colorSemantic.icon.neutral.subtle,
        }}>
          ▾
        </span>
      </button>
      {isOpen && (
        <div style={{
          paddingBottom: space[400],
          fontSize: 14,
          lineHeight: '22px',
          color: colorSemantic.text.neutral.subtle,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}>
          {children}
        </div>
      )}
    </div>
  );
};

AccordionItem.displayName = 'AccordionItem';

export interface AccordionProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ children, style, className }) => (
  <div
    className={className}
    style={{
      borderTop: `1px solid ${colorSemantic.divider.default}`,
      ...style,
    }}
  >
    {children}
  </div>
);

Accordion.displayName = 'Accordion';
