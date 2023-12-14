'use client';

import { signOut, useSession } from 'next-auth/react';
import NavbarLinks from '@/components/molecules/NavbarLinks';
import LinkElement from '@/components/atoms/LinkElement';
import Button from '@/components/atoms/Button'; // Add missing import

const Navbar = () => {
  const session = useSession();

  const pages = [
    {
      href: '/',
      name: 'Home',
    },
    {
      href: '/protected',
      name: 'Protected',
    },
    {
      href: '/serverAction',
      name: 'ServerAction',
    },
    {
      href: '/apiFromServer',
      name: 'APIfromServer',
    },
    {
      href: '/apiFromClient',
      name: 'APIfromClient',
    },
    {
      href: '/cats',
      name: 'Cats',
    },
  ];

  return (
    <div className='flex justify-between items-center bg-black p-1 px-6 fixed w-full'>
      <NavbarLinks pages={pages} />
      {session?.data?.user?.name ? (
        <Button action={signOut} text='Logout' />
      ) : (
        <LinkElement href='/RegisterForm'>SignIn</LinkElement>
      )}
    </div>
  );
};

export default Navbar;
