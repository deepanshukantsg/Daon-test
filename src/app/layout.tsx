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
          <div className='flex flex-col items-center justify-center gap-8 min-h-screen p-24'>
            {children}
          </div>
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
