import * as React from 'react';
export interface SearchInputProps {
  className?: string;
  style?: React.CSSProperties;
  /** empty | typing | loading | filled */
  state?: 'empty' | 'typing' | 'loading' | 'filled';
  value?: string;
  placeholder?: string;
  onChange?: (v: string) => void;
  onClear?: () => void;
  /** Optional address suggestions shown below the input (state="typing"). */
  suggestions?: string[];
  onSelectSuggestion?: (v: string) => void;
}
/**
 * @startingPoint section="Forms" subtitle="Address search input with loading/clear/suggestions states" viewport="320x180"
 */
export declare const SearchInput: React.FC<SearchInputProps>;
export default SearchInput;
