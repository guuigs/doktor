import * as React from 'react';
export interface SpecialtyCategory {
  label: string;
  options: string[];
}
export interface SpecialtyDropdownProps {
  className?: string;
  style?: React.CSSProperties;
  open?: boolean;
  selected?: string | null;
  categories?: SpecialtyCategory[];
  searchValue?: string;
  onSearchChange?: (v: string) => void;
  onSelect?: (v: string | null) => void;
  onToggle?: () => void;
}
/**
 * @startingPoint section="Forms" subtitle="Alternate specialty picker (dropdown, not the source's checkbox grid)" viewport="280x320"
 */
export declare const SpecialtyDropdown: React.FC<SpecialtyDropdownProps>;
export default SpecialtyDropdown;
