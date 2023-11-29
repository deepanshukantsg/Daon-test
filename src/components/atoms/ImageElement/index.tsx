import React from 'react';
import Image from 'next/image';

interface ImageElementRequiredProps {
  imgSrc: string;
  imgAlt: string;
}
interface ImageElementOptionalProps {
  width?: number;
  height?: number;
  avatar?: boolean;
}

interface ImageElementProps
  extends ImageElementRequiredProps,
    ImageElementOptionalProps {}

const defaultProps = {
  width: 120,
  height: 120,
  avatar: false,
};

const ImageElement = ({
  imgSrc,
  imgAlt,
  width,
  height,
  avatar,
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

ImageElement.defaultProps = defaultProps;

export default ImageElement;
