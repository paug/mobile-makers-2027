import * as React from 'react';
export interface ScrollTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Element to render. Default "h2" */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  /** Lightest weight (off-centre / leaving). Default 400 */
  from?: number;
  /** Heaviest weight (centred). Default 700 */
  to?: number;
  /** center = heaviest when centred in the viewport; leave = heaviest at top, thins as the user scrolls past (hero) */
  mode?: 'center' | 'leave';
  children?: React.ReactNode;
}
export declare function ScrollTitle(props: ScrollTitleProps): JSX.Element;