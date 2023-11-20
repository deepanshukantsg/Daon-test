import React from 'react';
import { getServerSession } from 'next-auth';
import CardMaker from '@/components/organisms/CardMaker';
import PageHeader from '@/components/organisms/PageHeader';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();
  return (
    <>
      <PageHeader
        pageName="Home"
        pageDescription="This is an example of using session on a React Server Component"
      />
      <CardMaker
        text={session?.user?.name}
        imgSrc={session?.user?.image}
        imgAlt={session?.user?.name}
        status="active"
        tagColor="orange"
        tagText="active"
        avatar
      />
    </>
  );
};
export default Home;
