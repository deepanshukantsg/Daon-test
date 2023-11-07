'use client';

import React from 'react';
import Link from 'next/link';
import AuthButton from './molecules/AuthButton';

const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-[#4F7757] text-white">
      <Link href="/">Home</Link>
      <Link href="/protected">Protected</Link>
      <Link href="/serverAction">Server Actions</Link>
      <Link href="/apiFromServer">API from Server</Link>
      <Link href="/apiFromClient">API from client</Link>
      <AuthButton />
    </div>
  );
};

export default Navbar;
