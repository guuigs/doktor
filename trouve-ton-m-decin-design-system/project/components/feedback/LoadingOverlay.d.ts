import * as React from 'react';
export interface LoadingOverlayProps {
  className?: string;
  style?: React.CSSProperties;
  /** e.g. "Chargement de la carte...", "Calcul de la zone...", "128 / 500 médecins..." */
  label?: string;
}
/**
 * @startingPoint section="Feedback" subtitle="Map/zone/coverage loading state" viewport="300x100"
 */
export declare const LoadingOverlay: React.FC<LoadingOverlayProps>;
export default LoadingOverlay;
