import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { getServerSession } from 'next-auth';
// eslint-disable-next-line camelcase
import { Work_Sans } from 'next/font/google';
import Navbar from '../components/organisms/Navbar';
import SessionProvider from '../components/SessionProvider';
import './globals.scss';

const worksans = Work_Sans({ subsets: ['latin'] });

export const metadata = {
  title: 'SG-Next Boilerplate',
  description: 'NextJS13 and Typescript',
};

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getServerSession();

  return (
    <html lang="en">
      <body className={`bg-black text-white ${worksans.className}`}>
        <SessionProvider session={session}>
          <main>
            <Navbar />
            <div className="flex min-h-screen flex-col items-center p-24">
              {children}
            </div>
          </main>
        </SessionProvider>
      </body>
    </html>
  );
};

export default RootLayout;
