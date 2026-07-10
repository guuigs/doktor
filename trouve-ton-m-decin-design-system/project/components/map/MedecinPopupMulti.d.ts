import * as React from 'react';
export interface MedecinPopupMultiProps {
  className?: string;
  style?: React.CSSProperties;
  name?: string;
  specialty?: string;
  sector?: string;
  addresses?: { address: string; phone?: string }[];
}
/**
 * @startingPoint section="Map" subtitle="Popup for a doctor with several cabinets (multi-adresse)" viewport="220x260"
 */
export declare const MedecinPopupMulti: React.FC<MedecinPopupMultiProps>;
export default MedecinPopupMulti;
