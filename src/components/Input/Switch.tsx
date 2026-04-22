import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  helperText?: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, helperText, id, disabled, checked, onChange, style, ...props }, ref) => {
    const inputId = id ?? `switch-${Math.random().toString(36).slice(2, 9)}`;
    const [internalChecked, setInternalChecked] = React.useState(checked ?? false);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalChecked(e.target.checked);
      onChange?.(e);
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: space[50], ...style }}>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: space[200],
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}>
          <div style={{ position: 'relative', width: 40, height: 24, flexShrink: 0 }}>
            <input
              ref={ref}
              id={inputId}
              type="checkbox"
              role="switch"
              aria-checked={isChecked}
              checked={isChecked}
              disabled={disabled}
              onChange={handleChange}
              style={{
                position: 'absolute',
                opacity: 0,
                width: '100%',
                height: '100%',
                cursor: disabled ? 'not-allowed' : 'pointer',
                margin: 0,
                zIndex: 1,
              }}
              {...props}
            />
            <span style={{
              display: 'block',
              width: 40,
              height: 24,
              borderRadius: radius.full,
              backgroundColor: disabled
                ? colorSemantic.disabled.background
                : isChecked
                ? colorSemantic.brand.default
                : colorSemantic.border.neutral.default,
              transition: 'background-color 0.2s ease',
              position: 'relative',
            }}>
              <span style={{
                position: 'absolute',
                top: 3,
                left: isChecked ? 19 : 3,
                width: 18,
                height: 18,
                borderRadius: radius.full,
                backgroundColor: '#ffffff',
                transition: 'left 0.2s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }} />
            </span>
          </div>
          {label && (
            <span style={{
              fontSize: 14,
              lineHeight: '22px',
              color: disabled ? colorSemantic.disabled.text : colorSemantic.text.neutral.default,
              fontWeight: 400,
            }}>
              {label}
            </span>
          )}
        </label>
        {helperText && (
          <p style={{
            margin: 0,
            paddingLeft: 40 + space[200],
            fontSize: 12,
            lineHeight: '20px',
            color: colorSemantic.text.neutral.subtle,
          }}>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
