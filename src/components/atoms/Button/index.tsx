'use client';

import React from 'react';
import {
  ButtonOptionalProps,
  ButtonProps,
} from '@/components/utils/componentTypes';

const defaultProps: ButtonOptionalProps = {
  type: 'button',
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
