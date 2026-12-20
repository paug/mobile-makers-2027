import * as React from 'react';
export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title: string;
  /** Mono caps line above the title */
  eyebrow?: string;
  children?: React.ReactNode;
  /** Action buttons, right-aligned */
  footer?: React.ReactNode;
  /** Max width in px. Default 520 */
  width?: number;
  /** Render the panel without scrim/positioning (for showcases) */
  inline?: boolean;
}
export declare function Dialog(props: DialogProps): JSX.Element | null;