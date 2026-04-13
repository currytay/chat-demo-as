import type { CSSProperties } from 'react';

export type IconName =
  | 'arrow'
  | 'arrow-up'
  | 'building'
  | 'chart'
  | 'chat'
  | 'check'
  | 'chevron-down'
  | 'chevron-right'
  | 'copy'
  | 'exit'
  | 'history'
  | 'male'
  | 'mention'
  | 'new-note'
  | 'pause'
  | 'people'
  | 'pin'
  | 'poll'
  | 'response'
  | 'sort'
  | 'text-sparkle'
  | 'user';

type Props = {
  name: IconName;
  size?: number;
  className?: string;
  style?: CSSProperties;
};

/**
 * Renders an SVG asset as a CSS mask so the icon's color is driven by the
 * parent's `color` (via `currentColor`). Lets us color icons through normal
 * CSS cascade instead of swapping image variants.
 */
export default function Icon({ name, size = 14, className, style }: Props) {
  const url = `url(/assets/${name}-icon.svg)`;
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        flexShrink: 0,
        backgroundColor: 'currentColor',
        WebkitMaskImage: url,
        maskImage: url,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        ...style,
      }}
    />
  );
}
