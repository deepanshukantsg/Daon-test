import React from 'react';
import CardMaker from '@/components/organisms/CardMaker';
import DisplayCards from '@/components/templates/containers/DisplayCards';
import Template from '@/components/templates/layouts/Template';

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
    <Template pageName="Cats" pageDescription="Cats from the API">
      <DisplayCards>
        <CardMaker cardsList={data} />
      </DisplayCards>
    </Template>
  );
};

export default Cats;
