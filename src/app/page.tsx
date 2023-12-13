import React from 'react';
import { getServerSession } from 'next-auth';
import Card from '@/components/molecules/Card';
import Template from '@/components/templates/layouts/Template';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();

  return (
    <Template
      pageName='Home'
      pageDescription='This is an example of using session on a React Server Component'
    >
      {session?.user?.name && session?.user?.image && (
        <Card
          text={session?.user?.name}
          imgSrc={session?.user?.image}
          imgAlt={session?.user?.name}
          status='active'
          tagColor='orange'
          tagText='active'
          avatar
        />
      )}
    </Template>
  );
};
export default Home;
