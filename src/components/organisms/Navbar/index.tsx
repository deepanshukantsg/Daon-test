import React from 'react';
import NavbarLinks from '@/components/molecules/navbarLinks';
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
      href: '/apiFromServer',
      name: 'API from Server',
    },
    {
      href: '/apiFromClient',
      name: 'API from Client',
    },
    {
      href: '/cats',
      name: 'Cats',
    },
  ];
  return (
    <div className="flex justify-between items-center p-4 bg-[#4F7757]">
      <NavbarLinks pages={pages} />
      <AuthButton />
    </div>
  );
};

export default Navbar;
