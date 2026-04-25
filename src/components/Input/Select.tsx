import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space, stroke } from '../../tokens/sizes';

export type SelectState = 'default' | 'error' | 'disabled';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  state?: SelectState;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, helperText, errorText, state = 'default', options, placeholder, id, style, ...props }, ref) => {
    const inputId = id ?? `select-${Math.random().toString(36).slice(2, 9)}`;
    const derivedState: SelectState = props.disabled ? 'disabled' : state;
    const descId = (errorText || helperText) ? `${inputId}-desc` : undefined;

    const borderColor = derivedState === 'error'
      ? colorSemantic.danger.border
      : derivedState === 'disabled'
      ? colorSemantic.disabled.border
      : colorSemantic.border.neutral.default;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: space[100], ...style }}>
        {label && (
          <label
            htmlFor={inputId}
            style={{
              fontSize: 14,
              fontWeight: 500,
              lineHeight: '22px',
              color: derivedState === 'disabled' ? colorSemantic.disabled.text : colorSemantic.text.neutral.default,
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            {label}
          </label>
        )}
        <div style={{ position: 'relative' }}>
          <select
            ref={ref}
            id={inputId}
            disabled={derivedState === 'disabled'}
            aria-invalid={derivedState === 'error' ? 'true' : undefined}
            aria-describedby={descId}
            style={{
              width: '100%',
              appearance: 'none',
              padding: `${space[200]}px ${space[1200]}px ${space[200]}px ${space[300]}px`,
              fontSize: 14,
              fontWeight: 400,
              lineHeight: '22px',
              fontFamily: 'Inter, system-ui, sans-serif',
              color: derivedState === 'disabled' ? colorSemantic.disabled.text : colorSemantic.text.neutral.default,
              backgroundColor: derivedState === 'disabled' ? colorSemantic.disabled.surface : colorSemantic.surface.base.page,
              border: `${stroke.border}px solid ${borderColor}`,
              borderRadius: radius.m,
              outline: 'none',
              cursor: derivedState === 'disabled' ? 'not-allowed' : 'pointer',
              boxSizing: 'border-box',
            }}
            {...props}
          >
            {placeholder && <option value="" disabled>{placeholder}</option>}
            {options.map(opt => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
          <span style={{
            position: 'absolute',
            right: space[300],
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            color: derivedState === 'disabled' ? colorSemantic.disabled.icon : colorSemantic.icon.neutral.subtle,
            fontSize: 12,
          }}>
            ▾
          </span>
        </div>
        {(errorText || helperText) && (
          <p
            id={descId}
            style={{
              margin: 0,
              fontSize: 12,
              lineHeight: '20px',
              fontFamily: 'Inter, system-ui, sans-serif',
              color: derivedState === 'error'
                ? colorSemantic.danger.text
                : derivedState === 'disabled'
                ? colorSemantic.disabled.text
                : colorSemantic.text.neutral.subtle,
            }}
          >
            {errorText ?? helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
