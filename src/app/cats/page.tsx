import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';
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
    <>
      <PageHeader pageName="Cats" pageDescription="Cats from the API" />
      <CardMaker text={data[6].id} imgSrc={data[6].url} imgAlt={data[6].id} />
    </>
  );
};

export default Cats;
