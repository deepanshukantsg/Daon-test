import React from 'react';
import Img from '@/components/atoms/images';
import Avatar from '@/components/atoms/images/avatar';
import Paragraph from '@/components/atoms/texts/Paragraph';
import Tag from '@/components/atoms/tags';

interface CardRequiredProps {
  text: string;
}

interface CardOptionalProps {
  imgSrc?: string;
  imgAlt?: string;
  status?: string;
  tagText?: string;
  tagColor?: string;
  avatar?: boolean;
}

interface CardProps extends CardRequiredProps, CardOptionalProps {}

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
        {tagText && <Tag tagText={tagText} tagColor={tagColor} />}
      </div>
      {!!imgSrc && avatar && <Avatar imgSrc={imgSrc} imgAlt={imgAlt} />}
      {!!imgSrc && !avatar && <Img imgSrc={imgSrc} imgAlt={imgAlt} />}
      <Paragraph text={text} textColor={textColor} />
    </div>
  );
};

Card.defaultProps = defaultProps;

export default Card;
