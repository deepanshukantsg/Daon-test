import React from 'react';
import {
  PageInfoOptionalProps,
  PageInfoProps,
} from '@/components/utils/componentTypes';

const defaultProps: PageInfoOptionalProps = { extraText: '' };

const PageInfo = ({ pageName, pageDescription, extraText }: PageInfoProps) => {
  return (
    <div className="border-b-4 border-black h-16">
      <h2>{pageName} </h2>
      <p>{pageDescription}</p>
      {extraText && <p>{extraText}</p>}
    </div>
  );
};

PageInfo.defaultProps = defaultProps;

export default PageInfo;
