import * as React from 'react';
export interface FoldedCardProps extends React.HTMLAttributes<HTMLElement> {
  /** paper (default) or inverse graphite sheet */
  tone?: 'paper' | 'inverse' | 'graphite';
  /** Step of the fold scale: sm 28, md 40, lg 56, xl 72. Default lg. A px number still works on older pages. */
  foldSize?: 'sm' | 'md' | 'lg' | 'xl' | number;
  /** Fold on hover / focus-within. Default: the next step up; xl stays as it is */
  hoverFoldSize?: 'sm' | 'md' | 'lg' | 'xl' | number;
  /** Corner radius. Default 0 (brand rule: sharp paper); allowed for off-brand collateral */
  radius?: number;
  /** Passed to FoldedCardInsetLabel: 0 = sharp notch, px = smooth inverted corner */
  curve?: number;
  /** Hover lift + ear growth + media zoom + action reveal. Default true */
  interactive?: boolean;
  children?: React.ReactNode;
}
/** Card with a real page-ear on the top-right corner: diagonal cut, blurred cast shadow under the flap, flat flap (no gradient) that grows on hover. Compose with FoldedCardMedia / Image / Overlay / InsetLabel / Pin / Content / Footer / Action. */
export declare function FoldedCard(props: FoldedCardProps): JSX.Element;
export interface FoldedCardMediaProps { ratio?: string; height?: number | string; children?: React.ReactNode; style?: React.CSSProperties; }
/** Media slot: aspect ratio (default 4 / 3) or fixed height; zooms 4% on hover. */
export declare function FoldedCardMedia(props: FoldedCardMediaProps): JSX.Element;
export interface FoldedCardImageProps { src?: string; alt?: string; /** Duotone tint: red | cyan | green */ hue?: 'red' | 'cyan' | 'green'; fit?: 'cover' | 'contain'; style?: React.CSSProperties; }
/** Cover image; with hue it becomes the brand duotone. No src renders a paper placeholder. */
export declare function FoldedCardImage(props: FoldedCardImageProps): JSX.Element;
/** Bottom-up ink gradient over the media for legible pins. */
export declare function FoldedCardOverlay(props: { strength?: number }): JSX.Element;
export interface FoldedCardInsetLabelProps { /** top-right is reserved for the dog-ear */ corner?: 'bottom-left' | 'bottom-right' | 'top-left'; children?: React.ReactNode; style?: React.CSSProperties; }
/** Paper tab notched out of a media corner, in mono caps. Never top-right (the dog-ear lives there). */
export declare function FoldedCardInsetLabel(props: FoldedCardInsetLabelProps): JSX.Element;
export interface FoldedCardPinProps { /** default top-left; top-right is the page-ear */ corner?: 'bottom-left' | 'bottom-right' | 'top-left'; tone?: 'brand' | 'accent' | 'success' | 'paper' | 'ink'; children?: React.ReactNode; style?: React.CSSProperties; }
/** Small coloured badge pinned onto the media. */
export declare function FoldedCardPin(props: FoldedCardPinProps): JSX.Element;
export declare function FoldedCardContent(props: { padding?: string | number; /** Lift children one after another on hover */ stagger?: boolean; children?: React.ReactNode; style?: React.CSSProperties }): JSX.Element;
/** Card hover state and surface, for custom children. */
export declare function useFoldedCard(): { hover: boolean; bg: string; inv: boolean; curve: number };
/** Per-index hover style for staggered content. */
export declare function useFoldedContentStaggerVariants(step?: number): (i: number) => React.CSSProperties;
export declare function FoldedCardFooter(props: { children?: React.ReactNode; style?: React.CSSProperties }): JSX.Element;
export interface FoldedCardActionProps { corner?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'; /** Show without hover */ always?: boolean; children?: React.ReactNode; style?: React.CSSProperties; }
export interface FoldedCornerProps { corner?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'; along?: 'h' | 'v'; bg?: string; size?: number; style?: React.CSSProperties; }
/** Continues an inset tab or pin along the media edge: sharp step, or masked inverted arc when the card has a curve. */
export declare function FoldedCorner(props: FoldedCornerProps): JSX.Element;
/** Button slot that unfolds on hover. */
export declare function FoldedCardAction(props: FoldedCardActionProps): JSX.Element;