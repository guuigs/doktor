import * as React from 'react';
export interface ClusterProps {
  className?: string;
  style?: React.CSSProperties;
  /** small (<10, 30px, sourced default) | medium (10-99, 38px) | large (100+, 48px) — intentional extension */
  size?: 'small' | 'medium' | 'large';
  /** Optional count label shown instead of the plus glyph — intentional extension */
  count?: number | string;
}
export declare const Cluster: React.FC<ClusterProps>;
export default Cluster;
