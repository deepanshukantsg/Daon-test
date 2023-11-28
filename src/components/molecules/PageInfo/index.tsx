import React from 'react';

type PageInfoRequiredProps = {
  pageName: string;
  pageDescription: string;
};

type PageInfoOptionalProps = { extraText?: string };

type PageInfoProps = PageInfoRequiredProps & PageInfoOptionalProps;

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
