import * as React from 'react';
export interface MedecinDotProps {
  className?: string;
  style?: React.CSSProperties;
  type?: "developped" | "default";
  /** Text content; defaults to "John Doe". */
  text1?: string;
  /** Text content; defaults to "01.02.03.04.05". */
  text2?: string;
  /** Text content; defaults to "2 RUE D ENGHIEN - 75010 PARIS". */
  text3?: string;
  /** Text content; defaults to "Catégorie 1". */
  text4?: string;
}
export declare const MedecinDot: React.FC<MedecinDotProps>;
export default MedecinDot;
