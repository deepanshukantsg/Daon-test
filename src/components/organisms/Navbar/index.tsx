import React from 'react';
import NavbarLinks from '@/components/molecules/NavbarLinks';
import AuthButton from '../AuthButton';

const Navbar = () => {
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
    <div className="flex justify-between items-center p-1 bg-black">
      <NavbarLinks pages={pages} />
      <AuthButton />
    </div>
  );
};

export default Navbar;
