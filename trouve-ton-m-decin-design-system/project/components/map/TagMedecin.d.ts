import * as React from 'react';
export interface TagMedecinProps {
  className?: string;
  style?: React.CSSProperties;
  /** Text content; defaults to "médecin généraliste". */
  text1?: string;
}
export declare const TagMedecin: React.FC<TagMedecinProps>;
export default TagMedecin;
