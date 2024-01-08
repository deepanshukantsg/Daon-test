import React from 'react';
import { getServerSession } from 'next-auth';
import Template from '@/components/templates/layouts/Template';
import LinkElement from '@/components/atoms/LinkElement';
import ImageElement from '@/components/atoms/ImageElement';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();

  return session ? (
    <Template
      pageName={`Hello, ${session?.user?.name}`}
      pageDescription='Welcome to SG NextJs boilerplate'
    >
      <ImageElement
        imgSrc='/logo-studio-graphene-horizontal.png'
        imgAlt='Studio Graphene Logo'
        width={180}
        height={180}
      />
    </Template>
  ) : (
    <Template
      pageName='Welcome!'
      pageDescription='Please login with your Github account to see more details'
    >
      <LinkElement textColor='black' href='/RegisterForm'>
        Login
      </LinkElement>
    </Template>
  );
};

export default Home;
