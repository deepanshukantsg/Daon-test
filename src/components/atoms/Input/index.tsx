/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/display-name */
import React, {
  forwardRef,
  DetailedHTMLProps,
  InputHTMLAttributes,
} from 'react';

export type InputProps = {
  name: string;
} & Omit<
  DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  'size'
>;

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({
    name, type = 'text', placeholder, ...props
  }, ref) => {
    return (
      <input
        ref={ref}
        name={name}
        type={type}
        placeholder={placeholder}
        {...props}
      />
    );
  },
);

export default Input;
