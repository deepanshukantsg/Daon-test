'use client';

import React from 'react';

const Button = ({ text, action }) => {
  return (
    <button
      className="bg-blue p-2 text-white rounded-md"
      type="button"
      onClick={() => {
        action();
      }}
    >
      {text}
    </button>
  );
};

export default Button;
