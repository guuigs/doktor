import * as React from 'react';
export interface ErrorOverlayProps {
  className?: string;
  style?: React.CSSProperties;
  message?: string;
}
/**
 * @startingPoint section="Feedback" subtitle="Error state — introduces --color-error" viewport="320x80"
 */
export declare const ErrorOverlay: React.FC<ErrorOverlayProps>;
export default ErrorOverlay;
