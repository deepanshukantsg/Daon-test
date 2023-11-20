import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';
import CardMaker from '@/components/organisms/CardMaker';
import DisplayCards from '@/components/templates/containers/DisplayCards';

// this page is an example of using templates to add styles to a page and its organisms.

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
      <DisplayCards>
        <CardMaker text={data[6].id} imgSrc={data[6].url} imgAlt={data[6].id} />
        <CardMaker text={data[2].id} imgSrc={data[9].url} imgAlt={data[1].id} />
        <CardMaker text={data[8].id} imgSrc={data[8].url} imgAlt={data[8].id} />
      </DisplayCards>
    </>
  );
};

export default Cats;
