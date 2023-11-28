import React from 'react';
import { getServerSession } from 'next-auth';
import Card from '@/components/molecules/Card';
import PageInfo from '@/components/molecules/PageInfo';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();
  return (
    <>
      <PageInfo
        pageName="Home"
        pageDescription="This is an example of using session on a React Server Component"
      />
      {session?.user?.name && session?.user?.image && (
        <Card
          text={session?.user?.name}
          imgSrc={session?.user?.image}
          imgAlt={session?.user?.name}
          status="active"
          tagColor="orange"
          tagText="active"
          avatar
        />
      )}
    </>
  );
};
export default Home;
