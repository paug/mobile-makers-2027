import * as React from 'react';
export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label?: string; description?: string; name?: string; value: string;
  checked?: boolean;
  onChange?: (value: string) => void;
}
export interface RadioGroupProps { name: string; value?: string; onChange?: (value: string) => void; options: { value: string; label: string; description?: string; disabled?: boolean }[]; style?: React.CSSProperties }
export declare function Radio(props: RadioProps): JSX.Element;
export declare function RadioGroup(props: RadioGroupProps): JSX.Element;