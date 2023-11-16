import React from 'react';
import Paragraph from '@/components/atoms/texts/Paragraph';
import Title from '@/components/atoms/texts/Title';

const PageInfo = ({ pageName, pageDescription, extraText }) => {
  return (
    <div className="border-b-4 border-black h-16">
      <Title text={pageName} />
      <Paragraph text={pageDescription} />
      {extraText && <Paragraph text={extraText} />}
    </div>
  );
};

export default PageInfo;
