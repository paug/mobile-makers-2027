import * as React from 'react';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** outlined (default) = label above, paper box; filled = M3-style tonal container with floating label + bottom indicator */
  variant?: 'outlined' | 'filled';
  label?: string;
  /** Small mono hint on the right of the label, e.g. "Optional" */
  hint?: string;
  help?: string;
  error?: string;
  required?: boolean;
  /** Lucide icon inside the field, leading */
  icon?: string;
}
export declare function Input(props: InputProps): JSX.Element;