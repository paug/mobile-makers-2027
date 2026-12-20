import * as React from 'react';
export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  variant?: 'outlined' | 'filled';
  label?: string; hint?: string; help?: string; error?: string; required?: boolean;
  options: SelectOption[];
  placeholder?: string;
}
export declare function Select(props: SelectProps): JSX.Element;