import React, { ReactNode } from 'react';
import PageInfo from '@/components/molecules/PageInfo';

interface TemplateProps {
  pageName: string;
  pageDescription: string;
  children: ReactNode;
}

const Template: React.FC<TemplateProps> = ({
  pageName,
  pageDescription,
  children,
}: TemplateProps) => {
  return (
    <div className='flex flex-col items-center gap-8'>
      <PageInfo pageName={pageName} pageDescription={pageDescription} />
      {children}
    </div>
  );
};

export default Template;
