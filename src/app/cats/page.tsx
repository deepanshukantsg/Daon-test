import React from 'react';
import CardMaker from '@/components/organisms/CardMaker';

async function getData() {
  const res = await fetch(
    'https://api.thecatapi.com/v1/images/search?limit=10',
    {
      headers: { 'x-api-key': process.env.CAT_API_KEY },
    },
  );
  return res.json();
}

const Cats = async () => {
  const data = await getData();

  return (
    <div>
      {data.map((cat) => {
        return (
          <CardMaker
            key={cat.id}
            text={cat?.id}
            imgSrc={cat?.url}
            imgAlt={cat?.name}
            status="active"
          />
        );
      })}
    </div>
  );
};

export default Cats;
