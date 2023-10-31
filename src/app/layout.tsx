import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { getServerSession } from 'next-auth';
import { Inter } from 'next/font/google';
import Navbar from '../components/Navbar';
import SessionProvider from '../components/SessionProvider';
import './globals.scss';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'SG-Next Boilerplate',
  description: 'NextJS13 and Typescript',
};

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getServerSession();

  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider session={session}>
          <main>
            <Navbar />
            {children}
          </main>
        </SessionProvider>
      </body>
    </html>
  );
};

export default RootLayout;
