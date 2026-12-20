import * as React from 'react';
export interface CreaseProps {
  /** Column divider instead of a row divider */
  vertical?: boolean;
  /** paper (default) or inverse for graphite surfaces */
  tone?: 'paper' | 'inverse' | 'graphite';
  /** CSS length along the crease. Default 100% */
  length?: string | number;
  /** Margin across the crease, px */
  inset?: number;
  style?: React.CSSProperties;
}
/** Fold-line divider: shadow face + lit face meeting on a seam. Use instead of a 1px hairline between sections, rows and columns. */
export declare function Crease(props: CreaseProps): JSX.Element;
