import React from 'react';
import { TagProps } from '@/components/utils/componentTypes';

const Tag = ({ tagText, tagColor }: TagProps) => {
  return (
    <div className={`p-2 rounded-lg  bg-${tagColor} text-white`}>
      {tagText.toUpperCase()}
    </div>
  );
};

export default Tag;
