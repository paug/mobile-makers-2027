import * as React from 'react';
export interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  /** mark = folded-paper M · wordmark = MOBILE MAKERS + date · lockup = mark + wordmark · android-makers / flutter-makers = sub-brand lockups */
  variant?: 'mark' | 'wordmark' | 'lockup' | 'android-makers' | 'flutter-makers';
  /** Rendered height in px; width follows the image ratio. Default 40 */
  height?: number;
  /** Relative path from the page to the assets/ folder. Default "../../assets" */
  assetsBase?: string;
}
export declare function Logo(props: LogoProps): JSX.Element;