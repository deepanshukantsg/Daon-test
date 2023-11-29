import React from 'react';

interface TagProps {
  tagText: string;
  tagColor: string;
}

const Tag = ({ tagText, tagColor }: TagProps) => {
  return (
    <div className={`p-2 rounded-lg  bg-${tagColor} text-white`}>
      {tagText.toUpperCase()}
    </div>
  );
};

export default Tag;
