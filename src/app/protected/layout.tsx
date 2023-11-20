import React from 'react';
// import '../globals.scss';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <div className="bg-gray p-4 h-fit">{children}</div>;
};

export default Layout;
