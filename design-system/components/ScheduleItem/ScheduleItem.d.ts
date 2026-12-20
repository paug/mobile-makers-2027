import * as React from 'react';
export interface ScheduleItemProps {
  time: string; duration?: string;
  title: string; speaker?: string; stage?: string;
  kind?: 'talk' | 'keynote' | 'workshop' | 'break' | 'social';
  topics?: string[];
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function ScheduleItem(props: ScheduleItemProps): JSX.Element;