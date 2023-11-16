import React from 'react';

const Tag = ({ tagText, tagColor }) => {
  return (
    <div className={`p-2 rounded-lg  bg-${tagColor} text-white`}>
      {tagText.toUpperCase()}
    </div>
  );
};

export default Tag;
