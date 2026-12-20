import * as React from 'react';
export interface SpeakerCardProps {
  name: string; role?: string; company?: string;
  topics?: string[];
  /** Photo URL; falls back to initials on the hue */
  photo?: string;
  hue?: 'cyan' | 'red' | 'green';
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function SpeakerCard(props: SpeakerCardProps): JSX.Element;