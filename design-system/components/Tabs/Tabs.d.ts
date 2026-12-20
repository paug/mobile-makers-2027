import * as React from 'react';
export interface TabItem { value: string; label: string; count?: number | string }
export interface TabsProps {
  items: TabItem[];
  value?: string; defaultValue?: string;
  onChange?: (value: string) => void;
  /** line = underline crease (default); boxed = joined square segments */
  variant?: 'line' | 'boxed';
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;