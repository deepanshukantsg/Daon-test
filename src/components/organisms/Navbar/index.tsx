'use client';

import ImageElement from '@/components/atoms/ImageElement';

const Navbar = () => {
  return (
    <div className='flex justify-between items-center bg-black p-1 px-6 fixed w-full'>
      <ImageElement
        imgSrc='/logo-black.jpeg'
        imgAlt='Studio Graphene Logo'
        width={64}
        height={64}
      />
    </div>
  );
};

export default Navbar;
