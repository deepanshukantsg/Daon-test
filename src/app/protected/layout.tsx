import React from 'react';
// import '../globals.scss';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <div className="bg-blue min-h-screen">{children}</div>;
};

export default Layout;
