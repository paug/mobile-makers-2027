import * as React from 'react';
export interface TicketCardProps {
  name: string;
  price: number | string; oldPrice?: number | string; currency?: string;
  /** e.g. "per person · incl. VAT" */
  period?: string;
  features?: string[];
  badge?: string;
  /** Ink background, lime CTA, violet shadow */
  featured?: boolean;
  soldOut?: boolean;
  cta?: string;
  onSelect?: () => void;
  style?: React.CSSProperties;
}
export declare function TicketCard(props: TicketCardProps): JSX.Element;