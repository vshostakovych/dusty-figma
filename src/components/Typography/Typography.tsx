import React from 'react';
import { typographyScale, TypographyVariant } from '../../tokens/typography';
import { colorSemantic } from '../../tokens/colors';

type AsElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label' | 'caption' | 'figcaption';

export interface TextProps {
  as?: AsElement;
  variant?: TypographyVariant;
  color?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  id?: string;
  htmlFor?: string;
}

const variantDefaults: Partial<Record<TypographyVariant, AsElement>> = {
  displayXl: 'h1',
  displayLg: 'h1',
  displayMd: 'h1',
  displaySm: 'h2',
  headlineLg: 'h2',
  headlineMd: 'h3',
  headlineSm: 'h4',
  titleLg: 'h5',
  titleMd: 'h5',
  titleSm: 'h6',
  titleXs: 'h6',
  bodyLg: 'p',
  bodyMd: 'p',
  bodySm: 'p',
  captionMd: 'span',
  captionSm: 'span',
  labelLg: 'span',
  labelMd: 'span',
  labelSm: 'span',
};

export const Text: React.FC<TextProps> = ({
  as,
  variant = 'bodyMd',
  color,
  children,
  style,
  className,
  id,
  htmlFor,
}) => {
  const typeStyle = typographyScale[variant];
  const tag = as ?? variantDefaults[variant] ?? 'span';

  const computedStyle: React.CSSProperties = {
    margin: 0,
    padding: 0,
    fontFamily: typeStyle.fontFamily,
    fontSize: typeStyle.fontSize,
    fontWeight: typeStyle.fontWeight,
    lineHeight: `${typeStyle.lineHeight}px`,
    letterSpacing: `${typeStyle.letterSpacing}px`,
    color: color ?? colorSemantic.text.neutral.default,
    ...style,
  };

  return React.createElement(tag, { style: computedStyle, className, id, htmlFor }, children);
};

Text.displayName = 'Text';
