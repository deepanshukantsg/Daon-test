import React from 'react';
import Link from 'next/link';

const LinkElement = ({ href, children }) => {
  return (
    <div className="hover:font-semibold">
      <Link href={href}>{children}</Link>
    </div>
  );
};

export default LinkElement;
