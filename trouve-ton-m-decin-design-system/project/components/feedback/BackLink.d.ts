import * as React from 'react';
export interface BackLinkProps {
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  onClick?: () => void;
}
/**
 * @startingPoint section="Feedback" subtitle="Back-navigation link (e.g. coverage → search)" viewport="140x24"
 */
export declare const BackLink: React.FC<BackLinkProps>;
export default BackLink;
