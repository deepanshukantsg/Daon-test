import React from 'react';
import Template from '@/components/templates/layouts/Template';
import ImageElement from '@/components/atoms/ImageElement';

// This is an example of using session on a React Server Component

const Home = async () => {
  return (
    <Template pageName='Welcome to SG NextJs boilerplate' pageDescription=''>
      <ImageElement
        imgSrc='/logo-studio-graphene-horizontal.png'
        imgAlt='Studio Graphene Logo'
        width={180}
        height={180}
      />
    </Template>
  );
};

export default Home;
