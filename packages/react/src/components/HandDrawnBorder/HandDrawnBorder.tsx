import type { CSSProperties } from 'react';
import './HandDrawnBorder.css';

/**
 * PLACEHOLDER ARTWORK.
 * These paths are a stand-in wobbly outline. Replace them with Tracy's scanned
 * and traced ink borders (one path per wobble level) once the test sheet is done.
 * The stroke stays a constant width at any size thanks to vector-effect.
 */
const paths = {
  subtle:
    'M3 6 C 20 3, 45 4.5, 70 3.5 S 95 4, 97 7 C 98.5 30, 96.5 60, 97.5 92 C 96 96.5, 70 96, 45 97 S 8 96.5, 3.5 95 C 2 70, 3.5 40, 3 6 Z',
  loose:
    'M4 8 C 18 2, 50 6, 72 2.5 S 96 6, 96.5 10 C 99 35, 95 62, 98 90 C 94 98, 66 94.5, 40 97.5 S 6 95, 2.5 92 C 4.5 66, 1 38, 4 8 Z',
} as const;

export type Wobble = keyof typeof paths;

export interface HandDrawnBorderProps {
  wobble?: Wobble;
  /** Stroke color; defaults to the edition's ink line color. */
  color?: string;
  /** Stroke width; defaults to the edition's regular stroke. */
  strokeWidth?: string;
  /** Fill behind the content. */
  fill?: string;
  /** Animate the line drawing itself in. */
  drawIn?: boolean;
}

export function HandDrawnBorder({
  wobble = 'subtle',
  color = 'var(--ar-color-line-default)',
  strokeWidth = 'var(--ar-edition-stroke-regular)',
  fill = 'none',
  drawIn = false,
}: HandDrawnBorderProps) {
  const style = { '--ar-hdb-stroke': strokeWidth } as CSSProperties;
  return (
    <svg
      className={`ar-hdb${drawIn ? ' ar-hdb--draw' : ''}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <path d={paths[wobble]} fill={fill} stroke={color} pathLength={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
