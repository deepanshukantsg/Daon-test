'use client';

import React from 'react';

interface ButtonRequiredProps {
  text: string;
  action: () => void;
}
interface ButtonOptionalProps {
  type?: 'button' | 'submit';
}

type ButtonProps = ButtonRequiredProps & ButtonOptionalProps;

const defaultProps = {
  type: '',
};

const Button = ({ text, action, type }: ButtonProps) => {
  return (
    <button
      className="bg-blue p-2 text-white rounded-md"
      type={type === 'submit' ? 'submit' : 'button'}
      onClick={() => {
        action();
      }}
    >
      {text}
    </button>
  );
};

Button.defaultProps = defaultProps;

export default Button;
