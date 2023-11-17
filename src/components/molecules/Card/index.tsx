import React from 'react';
import ImageElement from '@/components/atoms/ImageElement';
import Paragraph from '@/components/atoms/texts/Paragraph';
import Tag from '@/components/atoms/Tag';

interface CardRequiredProps {
  text: string;
}

interface CardOptionalProps {
  textColor?: 'black' | 'white';
  imgSrc?: string;
  imgAlt?: string;
  status?: string;
  tagText?: string;
  tagColor?: string;
  avatar?: boolean;
}

interface CardProps extends CardRequiredProps, CardOptionalProps {}

const defaultProps: CardOptionalProps = {
  textColor: 'black',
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
  textColor,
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
      <Paragraph text={text} textColor={textColor} />
    </div>
  );
};

Card.defaultProps = defaultProps;

export default Card;
