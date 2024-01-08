'use client';

import { signOut, useSession } from 'next-auth/react';
import NavbarLinks from '@/components/molecules/NavbarLinks';
import LinkElement from '@/components/atoms/LinkElement';
import Button from '@/components/atoms/Button';
import ImageElement from '@/components/atoms/ImageElement';

const Navbar = () => {
  const session = useSession();

  const pages = [
    {
      href: '/',
      name: 'Home',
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

  if (session?.data) {
    pages.push({
      href: '/protected',
      name: 'Protected',
    });
  }

  return (
    <div className='flex justify-between items-center bg-black p-1 px-6 fixed w-full'>
      <ImageElement
        imgSrc='/logo-black.jpeg'
        imgAlt='Studio Graphene Logo'
        width={64}
        height={64}
      />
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
