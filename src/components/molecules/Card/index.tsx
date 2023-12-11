import React from 'react';
import ImageElement from '@/components/atoms/ImageElement';
import Tag from '@/components/atoms/Tag';
import {
  CardOptionalProps,
  CardProps,
} from '@/components/utils/componentTypes';

const defaultProps: CardOptionalProps = {
  imgSrc: '',
  imgAlt: '',
  status: '',
  tagColor: '',
  tagText: '',
  avatar: false,
};

const Card = ({
  imgSrc,
  imgAlt,
  text,
  status,
  tagText,
  tagColor,
  avatar,
}: CardProps) => {
  return (
    <div
      className={`relative flex flex-col p-6 items-center gap-4 rounded-md ${
        status === 'active' ? 'bg-mustard' : 'bg-orange'
      }`}
    >
      <div className="absolute -top-4 -right-4">
        {tagText && <Tag {...{ tagText, tagColor }} />}
      </div>
      {!!imgSrc && (
        <ImageElement imgSrc={imgSrc} imgAlt={imgAlt} avatar={avatar} />
      )}
      <p>{text}</p>
    </div>
  );
};

Card.defaultProps = defaultProps;

export default Card;
