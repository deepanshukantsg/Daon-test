import React from 'react';
import Link from 'next/link';

const LinkElement = ({ href, children }) => {
  return (
    <div className="underline-offset-2 hover:underline-offset-4">
      <Link
        href={href}
        style={{
          textDecoration: 'underline',
        }}
      >
        {children}
      </Link>
    </div>
  );
};

export default LinkElement;
