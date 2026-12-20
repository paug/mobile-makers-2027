import * as React from 'react';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'paper' | 'brand' | 'red' | 'green' | 'accent' | 'graphite' | 'inverse';
  /** Deprecated, the dog-ear is always on */
  folded?: boolean;
  shadow?: 'fold' | 'lg' | 'paper' | 'none';
  padding?: string;
  /** Deprecated, no longer needed */
  pageColor?: string;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;