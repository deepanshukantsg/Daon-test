import React from 'react';
import PageInfo from '@/components/molecules/PageInfo';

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
    <PageInfo
      pageName={pageName}
      pageDescription={pageDescription}
      extraText={extraText ?? ''}
    />
  );
};

PageHeader.defaultProps = defaultProps;

export default PageHeader;
