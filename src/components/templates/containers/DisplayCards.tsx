import React from 'react';

const DisplayCards = ({ children }) => {
  return (
    <div className="flex justify-center gap-4 bg-gray p-6">{children}</div>
  );
};

export default DisplayCards;
