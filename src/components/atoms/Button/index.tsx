'use client';

import React from 'react';

interface ButtonRequiredProps {
  text: string;
}
interface ButtonOptionalProps {
  action?: () => void;
  type?: 'button' | 'submit';
}

interface ButtonProps extends ButtonRequiredProps, ButtonOptionalProps {}

const defaultProps = {
  type: '',
  action: () => {},
};

const Button = ({ text, action, type }: ButtonProps) => {
  return (
    <button
      className="bg-blue p-2 text-white rounded-md"
      type={type === 'submit' ? 'submit' : 'button'}
      onClick={() => {
        if (type !== 'submit') action?.();
      }}
    >
      {text}
    </button>
  );
};

Button.defaultProps = defaultProps;

export default Button;
