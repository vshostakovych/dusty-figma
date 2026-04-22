import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { space } from '../../tokens/sizes';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, helperText, id, style, disabled, ...props }, ref) => {
    const inputId = id ?? `radio-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: space[50], ...style }}>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: space[200],
          cursor: disabled ? 'not-allowed' : 'pointer',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}>
          <input
            ref={ref}
            id={inputId}
            type="radio"
            disabled={disabled}
            style={{
              width: 16,
              height: 16,
              flexShrink: 0,
              accentColor: colorSemantic.brand.default,
              cursor: disabled ? 'not-allowed' : 'pointer',
            }}
            {...props}
          />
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
            paddingLeft: space[200] + 16,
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

Radio.displayName = 'Radio';
