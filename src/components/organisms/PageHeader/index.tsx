import React from 'react';
import Paragraph from '@/components/atoms/texts/Paragraph';
import Title from '@/components/atoms/texts/Title';

interface PageHeaderRequiredProps {
  pageName: string;
  pageDescription: string;
}

interface PageHeaderOptionalProps {
  extraText?: string;
}

interface PageHeaderProps
  extends PageHeaderRequiredProps,
    PageHeaderOptionalProps {}

const defaultProps: PageHeaderOptionalProps = {
  extraText: '',
};

const PageHeader = ({
  pageName,
  pageDescription,
  extraText,
}: PageHeaderProps) => {
  return (
    <>
      <Title text={pageName} />
      <Paragraph text={pageDescription} />
      {extraText && <Paragraph text={extraText} />}
    </>
  );
};

PageHeader.defaultProps = defaultProps;

export default PageHeader;
