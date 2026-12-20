import * as React from 'react';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = red (one per view), secondary = paper outline, accent = cyan, inverse = graphite, ghost = flat text */
  variant?: 'primary' | 'secondary' | 'accent' | 'inverse' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** Lucide icon name, leading */
  icon?: string;
  /** Lucide icon name, trailing */
  iconRight?: string;
  fullWidth?: boolean;
  /** Render as another element, e.g. "a" */
  as?: string;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;