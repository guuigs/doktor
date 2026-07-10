import * as React from 'react';
export interface ResultCounterProps {
  className?: string;
  style?: React.CSSProperties;
  /** Full label, e.g. "12 médecins dans la zone" or "182 100 médecins affichés". */
  label?: string;
}
/**
 * @startingPoint section="Feedback" subtitle="Result/stat count chip (search + coverage pages)" viewport="220x40"
 */
export declare const ResultCounter: React.FC<ResultCounterProps>;
export default ResultCounter;
