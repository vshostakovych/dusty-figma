import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { space, stroke } from '../../tokens/sizes';

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
  badge?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
  className?: string;
  children?: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  value: controlledValue,
  defaultValue,
  onChange,
  style,
  className,
  children,
}) => {
  const [internalValue, setInternalValue] = React.useState(defaultValue ?? tabs[0]?.value);
  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : internalValue;

  const handleSelect = (val: string) => {
    if (!isControlled) setInternalValue(val);
    onChange?.(val);
  };

  return (
    <div className={className} style={style}>
      <div
        role="tablist"
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          borderBottom: `1px solid ${colorSemantic.divider.default}`,
          gap: 0,
        }}
      >
        {tabs.map(tab => {
          const isActive = tab.value === activeValue;
          return (
            <button
              key={tab.value}
              role="tab"
              aria-selected={isActive}
              disabled={tab.disabled}
              onClick={() => !tab.disabled && handleSelect(tab.value)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: space[100],
                padding: `${space[300]}px ${space[400]}px`,
                background: 'none',
                border: 'none',
                borderBottom: isActive
                  ? `${stroke.border200}px solid ${colorSemantic.brand.default}`
                  : `${stroke.border200}px solid transparent`,
                marginBottom: -1,
                cursor: tab.disabled ? 'not-allowed' : 'pointer',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 14,
                fontWeight: isActive ? 600 : 400,
                lineHeight: '22px',
                color: tab.disabled
                  ? colorSemantic.disabled.text
                  : isActive
                  ? colorSemantic.brand.default
                  : colorSemantic.text.neutral.subtle,
                transition: 'color 0.15s ease, border-color 0.15s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {tab.label}
              {tab.badge}
            </button>
          );
        })}
      </div>
      {children}
    </div>
  );
};

Tabs.displayName = 'Tabs';
