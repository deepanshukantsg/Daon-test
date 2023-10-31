import React from 'react';
import { getServerSession } from 'next-auth';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h4>NextJS Boilerplate</h4>
      {session?.user?.name ? (
        <div>{session.user.name}</div>
      ) : (
        <div>Not logged in</div>
      )}
    </main>
  );
};
export default Home;
