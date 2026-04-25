import React from 'react';
import { colorSemantic } from '../../tokens/colors';
import { radius } from '../../tokens/sizes';
import { Avatar, AvatarProps } from './Avatar';

export interface AvatarGroupProps {
  avatars: AvatarProps[];
  max?: number;
  size?: AvatarProps['size'];
  style?: React.CSSProperties;
  className?: string;
}

export const AvatarGroup: React.FC<AvatarGroupProps> = ({
  avatars,
  max = 5,
  size = 'medium',
  style,
  className,
}) => {
  const sizeMap = { large: 48, medium: 36, small: 28 };
  const dim = sizeMap[size];
  const overlap = Math.round(dim * 0.3);

  const visible = avatars.slice(0, max);
  const overflow = avatars.length - max;

  return (
    <div
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        ...style,
      }}
    >
      {visible.map((avatar, i) => (
        <div
          key={i}
          style={{
            marginLeft: i === 0 ? 0 : -overlap,
            outline: `2px solid ${colorSemantic.surface.base.page}`,
            borderRadius: avatar.shape === 'square' ? radius.m : radius.full,
            zIndex: visible.length - i,
            position: 'relative',
          }}
        >
          <Avatar {...avatar} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          aria-label={`+${overflow} more`}
          style={{
            marginLeft: -overlap,
            width: dim,
            height: dim,
            borderRadius: radius.full,
            backgroundColor: colorSemantic.surface.base.overlay,
            color: colorSemantic.text.neutral.subtle,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: Math.round(dim * 0.28),
            fontWeight: 600,
            fontFamily: 'Inter, system-ui, sans-serif',
            outline: `2px solid ${colorSemantic.surface.base.page}`,
            zIndex: 0,
            position: 'relative',
          }}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
};

AvatarGroup.displayName = 'AvatarGroup';
