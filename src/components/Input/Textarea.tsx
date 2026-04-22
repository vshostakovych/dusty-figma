import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space, stroke } from '../../tokens/sizes';

export type TextareaState = 'default' | 'error' | 'disabled';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  errorText?: string;
  state?: TextareaState;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helperText, errorText, state = 'default', id, style, ...props }, ref) => {
    const inputId = id ?? `textarea-${Math.random().toString(36).slice(2, 9)}`;
    const derivedState: TextareaState = props.disabled ? 'disabled' : state;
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
        <textarea
          ref={ref}
          id={inputId}
          disabled={derivedState === 'disabled'}
          aria-invalid={derivedState === 'error' ? 'true' : undefined}
          aria-describedby={descId}
          style={{
            width: '100%',
            padding: `${space[200]}px ${space[300]}px`,
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '22px',
            fontFamily: 'Inter, system-ui, sans-serif',
            color: derivedState === 'disabled' ? colorSemantic.disabled.text : colorSemantic.text.neutral.default,
            backgroundColor: derivedState === 'disabled' ? colorSemantic.disabled.surface : colorSemantic.surface.base.page,
            border: `${stroke.border}px solid ${borderColor}`,
            borderRadius: radius.m,
            outline: 'none',
            resize: 'vertical',
            minHeight: 96,
            boxSizing: 'border-box',
            transition: 'border-color 0.15s ease',
          }}
          {...props}
        />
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

Textarea.displayName = 'Textarea';
