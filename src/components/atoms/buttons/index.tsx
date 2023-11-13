'use client';

import React from 'react';

const Button = ({ text, action }) => {
  return (
    <button
      className="bg-[#1E5ADE] p-2"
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
