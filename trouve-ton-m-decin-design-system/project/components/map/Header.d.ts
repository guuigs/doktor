import * as React from 'react';
export interface HeaderProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "Trouver un médecin". */
  text1?: string;
  /** Text content; defaults to "Carte de chaleur des médecins de France". */
  text2?: string;
}
export declare const Header: React.FC<HeaderProps>;
export default Header;
