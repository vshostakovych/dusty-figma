import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space, stroke } from '../../tokens/sizes';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helperText, errorText, indeterminate, id, style, disabled, ...props }, ref) => {
    const inputId = id ?? `checkbox-${Math.random().toString(36).slice(2, 9)}`;
    const internalRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => internalRef.current!);
    React.useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate ?? false;
      }
    }, [indeterminate]);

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
            ref={internalRef}
            id={inputId}
            type="checkbox"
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
        {(errorText || helperText) && (
          <p style={{
            margin: 0,
            paddingLeft: space[200] + 16,
            fontSize: 12,
            lineHeight: '20px',
            color: errorText ? colorSemantic.danger.text : colorSemantic.text.neutral.subtle,
          }}>
            {errorText ?? helperText}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
