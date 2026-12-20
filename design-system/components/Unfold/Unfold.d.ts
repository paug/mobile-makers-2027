import * as React from 'react';
export interface UnfoldProps {
  /** false keeps the sheet folded flat; flip to true to open */
  open?: boolean;
  /** Hinge edge */
  from?: 'top' | 'bottom' | 'left' | 'right';
  /** ms before opening (for staggers) */
  delay?: number;
  /** CSS duration; default var(--dur-spatial) */
  duration?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Origami entrance: the child swings open on a hinge from edge-on to face-on, shade lifting as it opens. */
export declare function Unfold(props: UnfoldProps): JSX.Element;
export interface UnfoldListProps { open?: boolean; from?: 'top' | 'bottom' | 'left' | 'right'; stagger?: number; children?: React.ReactNode; style?: React.CSSProperties; }
/** Staggered Unfold over each child. */
export declare function UnfoldList(props: UnfoldListProps): JSX.Element;
