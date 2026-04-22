import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius } from '../../tokens/sizes';

export type AvatarType = 'image' | 'initial';
export type AvatarSize = 'large' | 'medium' | 'small';
export type AvatarShape = 'circle' | 'square';

export interface AvatarProps {
  type?: AvatarType;
  size?: AvatarSize;
  shape?: AvatarShape;
  src?: string;
  alt?: string;
  initials?: string;
  style?: React.CSSProperties;
  className?: string;
}

const sizeMap = {
  large:  { dimension: 48, fontSize: 18 },
  medium: { dimension: 36, fontSize: 14 },
  small:  { dimension: 28, fontSize: 11 },
} as const;

export const Avatar: React.FC<AvatarProps> = ({
  type = 'initial',
  size = 'medium',
  shape = 'circle',
  src,
  alt = '',
  initials,
  style,
  className,
}) => {
  const { dimension, fontSize } = sizeMap[size];
  const borderRadius = shape === 'circle' ? radius.full : radius.m;

  const baseStyle: React.CSSProperties = {
    width: dimension,
    height: dimension,
    borderRadius,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
    ...style,
  };

  if (type === 'image' && src) {
    return (
      <div className={className} style={baseStyle}>
        <img
          src={src}
          alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
    );
  }

  const displayInitials = (initials ?? alt)
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={className}
      aria-label={alt}
      style={{
        ...baseStyle,
        backgroundColor: colorSemantic.secondary.default,
        color: colorSemantic.secondary.onSecondary,
        fontSize,
        fontWeight: 600,
        fontFamily: 'Inter, system-ui, sans-serif',
        letterSpacing: '0.01em',
      }}
    >
      {displayInitials}
    </div>
  );
};

Avatar.displayName = 'Avatar';
