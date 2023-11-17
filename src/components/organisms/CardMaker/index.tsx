import React from 'react';
import Card from '@/components/molecules/Card';

interface CardMakerRequiredProps {
  text: string;
}
interface CardMakerOptionalProps {
  imgSrc?: string;
  imgAlt?: string;
  status?: string;
  tagColor?: string;
  tagText?: string;
  avatar?: boolean;
}

interface CardMakerProps
  extends CardMakerRequiredProps,
    CardMakerOptionalProps {}

const defaultProps: CardMakerOptionalProps = {
  imgSrc: '',
  imgAlt: '',
  status: '',
  tagColor: '',
  tagText: '',
  avatar: false,
};

const CardMaker = ({
  imgSrc,
  imgAlt,
  text,
  status,
  tagColor,
  tagText,
  avatar,
}: CardMakerProps) => {
  return text ? (
    <Card
      imgSrc={imgSrc}
      imgAlt={imgAlt}
      text={`Name: ${text}`}
      status={status ? 'active' : 'inactive'}
      tagColor={tagColor}
      tagText={tagText}
      avatar={avatar}
      textColor="white"
    />
  ) : (
    <Card text="No user logged in" status="inactive" />
  );
};

CardMaker.defaultProps = defaultProps;

export default CardMaker;
