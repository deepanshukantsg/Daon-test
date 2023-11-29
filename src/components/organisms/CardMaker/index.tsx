import React from 'react';
import Card, { CardProps } from '@/components/molecules/Card';

interface CatProps {
  id: string;
  url: string;
}
interface CardMakerProps {
  cardsList: Array<CatProps | CardProps>;
}

const CardMaker = ({ cardsList }: CardMakerProps) => {
  if (cardsList.length === 0) {
    return <Card text="No user logged in" status="inactive" />;
  }
  if (cardsList.length === 1) {
    const card = cardsList[0] as CardProps;
    return (
      <Card
        imgSrc={card.imgSrc}
        imgAlt={card.imgAlt}
        text={card.text}
        status={card.status}
        tagColor={card.tagColor}
        tagText={card.tagText}
        avatar={card.avatar}
      />
    );
  }

  return (cardsList as CatProps[]).map((card) => {
    return (
      <Card key={card.id} imgSrc={card.url} imgAlt={card.id} text={card.id} />
    );
  });
};
export default CardMaker;
