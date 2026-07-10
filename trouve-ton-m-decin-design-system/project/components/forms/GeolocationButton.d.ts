import * as React from 'react';
export interface GeolocationButtonProps {
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  onClick?: () => void;
}
/**
 * @startingPoint section="Forms" subtitle="Geolocate-me action, button-ized" viewport="160x24"
 */
export declare const GeolocationButton: React.FC<GeolocationButtonProps>;
export default GeolocationButton;
