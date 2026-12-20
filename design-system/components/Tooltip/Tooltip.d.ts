import * as React from 'react';
export interface TooltipProps {
  label: string;
  placement?: 'top' | 'bottom';
  children: React.ReactNode;
  /** Keep visible (showcases) */
  alwaysOpen?: boolean;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;