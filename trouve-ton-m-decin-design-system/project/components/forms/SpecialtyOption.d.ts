import * as React from 'react';
export interface SpecialtyOptionProps {
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  selected?: boolean;
  onClick?: () => void;
}
export declare const SpecialtyOption: React.FC<SpecialtyOptionProps>;
export default SpecialtyOption;
