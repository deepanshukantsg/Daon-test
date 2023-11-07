'use client';

import React from 'react';

const Button = ({ text, action, styles }) => {
  return (
    <button
      className={styles}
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
