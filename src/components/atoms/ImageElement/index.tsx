import React from 'react';
import Image from 'next/image';
import { ImageElementProps } from '@/components/utils/componentTypes';

const ImageElement = ({
  imgSrc,
  imgAlt,
  width = 120,
  height = 120,
  avatar = false,
}: ImageElementProps) => {
  return (
    <Image
      src={imgSrc}
      width={width}
      height={height}
      alt={imgAlt}
      style={
        avatar
          ? {
              objectFit: 'cover',
              objectPosition: 'center',
              borderRadius: '100px',
            }
          : {}
      }
    />
  );
};

export default ImageElement;
