import * as React from 'react';
export interface PhonenumberProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "01.02.03.04.05". */
  text1?: string;
}
export declare const Phonenumber: React.FC<PhonenumberProps>;
export default Phonenumber;
