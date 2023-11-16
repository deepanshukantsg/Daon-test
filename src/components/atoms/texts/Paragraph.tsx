import React from 'react';

const Paragraph = ({ text, textColor = 'black' }) => {
  return <p className={`text-base text-${textColor}`}>{text}</p>;
};

export default Paragraph;
