import * as React from 'react';
export interface FoldProps {
  shape?: 'crane' | 'kite' | 'shard' | 'hexafold' | 'corner';
  hue?: 'violet' | 'magenta' | 'lime' | 'cyan' | 'ink' | 'paper' | string;
  /** Square size in px. Default 120 */
  size?: number;
  /** Direction of the light/shadow split */
  crease?: 'vertical' | 'horizontal' | 'diagonal';
  rotate?: number;
  style?: React.CSSProperties;
}
export declare function Fold(props: FoldProps): JSX.Element;