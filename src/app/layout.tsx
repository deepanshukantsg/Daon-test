import React from 'react';
// eslint-disable-next-line camelcase
import { Work_Sans } from 'next/font/google';
import Navbar from '../components/organisms/Navbar';
import './globals.scss';

const worksans = Work_Sans({ subsets: ['latin'] });

export const metadata = {
  title: 'Next Boilerplate',
  description: 'NextJS13 and Typescript',
};

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang='en'>
      <body className={`bg-white text-black ${worksans.className}`}>
        <main>
          <Navbar />
          {children}
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
