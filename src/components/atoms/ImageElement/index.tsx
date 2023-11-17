import React from 'react';
import Image from 'next/image';

const ImageElement = ({
  imgSrc,
  imgAlt,
  width = 120,
  height = 120,
  avatar = false,
}) => {
  return (
    <Image
      src={imgSrc}
      width={width}
      height={height}
      alt={imgAlt}
      style={
        avatar && {
          objectFit: 'cover',
          objectPosition: 'center',
          borderRadius: '100px',
        }
      }
    />
  );
};

export default ImageElement;
