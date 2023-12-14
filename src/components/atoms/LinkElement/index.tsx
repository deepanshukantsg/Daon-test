import React from 'react';
import Link from 'next/link';
import { LinkElementProps } from '@/components/utils/componentTypes';

const LinkElement = ({ href, children }: LinkElementProps) => {
  return (
    <div className='hover:font-semibold text-white'>
      <Link href={href}>{children}</Link>
    </div>
  );
};

export default LinkElement;
