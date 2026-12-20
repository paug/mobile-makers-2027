import * as React from 'react';
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name, e.g. "arrow-right", "calendar", "map-pin" */
  name: string;
  /** Pixel size (square). Default 20 */
  size?: number;
  /** CSS color; defaults to currentColor */
  color?: string;
}
export declare function Icon(props: IconProps): JSX.Element;