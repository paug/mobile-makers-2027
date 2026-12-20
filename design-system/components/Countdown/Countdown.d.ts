import * as React from 'react';
export interface CountdownProps {
  /** ISO date; default 30 April 2027 09:00 Paris */
  target?: string;
  labels?: [string, string, string];
  tone?: 'ink' | 'paper';
  style?: React.CSSProperties;
}
export declare function Countdown(props: CountdownProps): JSX.Element;