import React from 'react';
import Card from '@/components/molecules/Cards';

interface CardMakerRequiredProps {
  text: string;
}
interface CardMakerOptionalProps {
  imgSrc?: string;
  imgAlt?: string;
  status?: string;
  tagColor?: string;
  tagText?: string;
  userCard?: boolean;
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
  userCard: true,
};

const CardMaker = ({
  imgSrc,
  imgAlt,
  text,
  status,
  tagColor,
  tagText,
  userCard,
}: CardMakerProps) => {
  return text ? (
    <Card
      imgSrc={imgSrc}
      imgAlt={imgAlt}
      text={userCard ? `Name: ${text}` : text}
      status={status ? 'active' : 'inactive'}
      tagColor={tagColor}
      tagText={tagText}
      avatar={userCard}
      textColor={userCard ? 'white' : ''}
    />
  ) : (
    <Card
      text={userCard ? 'No user logged in' : 'Not available'}
      status="inactive"
    />
  );
};

CardMaker.defaultProps = defaultProps;

export default CardMaker;
