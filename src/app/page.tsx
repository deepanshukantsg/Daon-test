import React from 'react';
import { getServerSession } from 'next-auth';
import CardMaker from '@/components/organisms/CardMaker';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();
  return (
    <div className="flex flex-col items-center gap-4">
      <h4>NextJS Boilerplate</h4>
      {session?.user?.name ? (
        <CardMaker
          text={`Name: ${session?.user?.name}`}
          imgSrc={session.user.image}
          imgAlt={session.user.name}
          status="active"
          tagColor="green"
          tagText="active"
        />
      ) : (
        <CardMaker
          text="No user logged in"
          status="inactive"
          tagColor="red"
          tagText="inactive"
        />
      )}
      <p>*This is an example of using session on a React Server Component</p>
    </div>
  );
};
export default Home;
