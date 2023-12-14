import React from 'react';
import { PageInfoProps } from '@/components/utils/componentTypes';

const PageInfo = ({ pageName, pageDescription, extraText = '' }: PageInfoProps) => {
  return (
    <div className='border-b-4 border-black h-16'>
      <h2>{pageName} </h2>
      <p>{pageDescription}</p>
      {extraText && <p>{extraText}</p>}
    </div>
  );
};

export default PageInfo;
