import * as React from 'react';
export interface TransportButtonProps {
  className?: string;
  style?: React.CSSProperties;
  /** Label text, e.g. "Voiture" / "Vélo" / "A pied". */
  label?: string;
  /** Active/selected state — indigo text, matches the source's transport toggle. */
  active?: boolean;
  onClick?: () => void;
}
/**
 * @startingPoint section="Forms" subtitle="Transport mode toggle button" viewport="120x24"
 */
export declare const TransportButton: React.FC<TransportButtonProps>;
export default TransportButton;
