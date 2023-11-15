import React from 'react';
import Image from 'next/image';

const Img = ({
  imgSrc, imgAlt, width = 120, height = 120,
}) => {
  return <Image src={imgSrc} width={width} height={height} alt={imgAlt} />;
};

export default Img;
