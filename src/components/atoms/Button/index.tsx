'use client';

import React from 'react';
import { ButtonProps } from '@/components/utils/componentTypes';

const Button = ({ text, action = () => {}, type = 'button' }: ButtonProps) => {
  return (
    <button
      className='bg-blue p-2 text-white rounded-md'
      type={type === 'submit' ? 'submit' : 'button'}
      onClick={() => {
        if (type !== 'submit') action?.();
      }}
    >
      {text}
    </button>
  );
};

export default Button;
