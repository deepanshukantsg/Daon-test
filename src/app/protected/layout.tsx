import React from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <div className="bg-gray p-4 h-fit">{children}</div>;
};

export default Layout;
