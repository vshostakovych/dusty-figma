import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius, space } from '../../tokens/sizes';

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  style,
  className,
}) => {
  React.useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: colorSemantic.overlay.dark.blanket,
          zIndex: 1000,
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'dialog-title' : undefined}
        aria-describedby={description ? 'dialog-desc' : undefined}
        className={className}
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          maxWidth: 560,
          backgroundColor: colorSemantic.surface.base.page,
          borderRadius: radius.xl,
          boxShadow: `0 20px 60px ${colorSemantic.overlay.dark.strong}`,
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          maxHeight: 'calc(100vh - 48px)',
          ...style,
        }}
      >
        {(title || onClose) && (
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            padding: `${space[600]}px ${space[600]}px ${space[400]}px`,
            gap: space[300],
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              {title && (
                <h2
                  id="dialog-title"
                  style={{
                    margin: 0,
                    fontSize: 20,
                    fontWeight: 700,
                    lineHeight: '26px',
                    color: colorSemantic.text.neutral.default,
                    fontFamily: 'Inter, system-ui, sans-serif',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  id="dialog-desc"
                  style={{
                    margin: `${space[100]}px 0 0`,
                    fontSize: 14,
                    fontWeight: 400,
                    lineHeight: '22px',
                    color: colorSemantic.text.neutral.subtle,
                    fontFamily: 'Inter, system-ui, sans-serif',
                  }}
                >
                  {description}
                </p>
              )}
            </div>
            {onClose && (
              <button
                onClick={onClose}
                aria-label="Close dialog"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 20,
                  color: colorSemantic.icon.neutral.subtle,
                  padding: 0,
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            )}
          </div>
        )}
        {children && (
          <div style={{
            padding: `0 ${space[600]}px`,
            overflowY: 'auto',
            flex: 1,
          }}>
            {children}
          </div>
        )}
        {footer && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: space[200],
            padding: `${space[400]}px ${space[600]}px ${space[600]}px`,
            borderTop: `1px solid ${colorSemantic.divider.default}`,
            marginTop: space[400],
          }}>
            {footer}
          </div>
        )}
      </div>
    </>
  );
};

Dialog.displayName = 'Dialog';
