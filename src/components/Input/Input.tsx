import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space, stroke } from '../../tokens/sizes';

export type InputState = 'default' | 'error' | 'disabled';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  errorText?: string;
  state?: InputState;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const stateStyles: Record<InputState, { border: string; bg: string; color: string; placeholderColor: string }> = {
  default: {
    border: colorSemantic.border.neutral.default,
    bg: colorSemantic.surface.base.page,
    color: colorSemantic.text.neutral.default,
    placeholderColor: colorSemantic.text.neutral.muted,
  },
  error: {
    border: colorSemantic.danger.border,
    bg: colorSemantic.surface.base.page,
    color: colorSemantic.text.neutral.default,
    placeholderColor: colorSemantic.text.neutral.muted,
  },
  disabled: {
    border: colorSemantic.disabled.border,
    bg: colorSemantic.disabled.surface,
    color: colorSemantic.disabled.text,
    placeholderColor: colorSemantic.disabled.text,
  },
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({
    label,
    helperText,
    errorText,
    state = 'default',
    leadingIcon,
    trailingIcon,
    id,
    style,
    ...props
  }, ref) => {
    const inputId = id ?? `input-${Math.random().toString(36).slice(2, 9)}`;
    const colors = stateStyles[state];
    const derivedState: InputState = props.disabled ? 'disabled' : state;
    const derivedColors = stateStyles[derivedState];
    const descId = (errorText || helperText) ? `${inputId}-desc` : undefined;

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
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          {leadingIcon && (
            <span style={{
              position: 'absolute',
              left: space[300],
              color: derivedState === 'disabled' ? colorSemantic.disabled.icon : colorSemantic.icon.neutral.subtle,
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}>
              {leadingIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={derivedState === 'disabled'}
            aria-invalid={derivedState === 'error' ? 'true' : undefined}
            aria-describedby={descId}
            style={{
              width: '100%',
              padding: `${space[200]}px ${trailingIcon ? space[1200] : space[300]}px ${space[200]}px ${leadingIcon ? space[1200] : space[300]}px`,
              fontSize: 14,
              fontWeight: 400,
              lineHeight: '22px',
              fontFamily: 'Inter, system-ui, sans-serif',
              color: derivedColors.color,
              backgroundColor: derivedColors.bg,
              border: `${stroke.border}px solid ${derivedColors.border}`,
              borderRadius: radius.m,
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.15s ease',
            }}
            {...props}
          />
          {trailingIcon && (
            <span style={{
              position: 'absolute',
              right: space[300],
              color: derivedState === 'disabled' ? colorSemantic.disabled.icon : colorSemantic.icon.neutral.subtle,
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}>
              {trailingIcon}
            </span>
          )}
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

Input.displayName = 'Input';
