import React from 'react';
import Image from 'next/image';

const Img = ({ imgSrc, imgAlt }) => {
  return (
    <div className="relative h-[120px] w-[120px]">
      <Image
        src={imgSrc}
        fill
        alt={imgAlt}
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
          borderRadius: '100px',
        }}
      />
    </div>
  );
};

export default Img;
