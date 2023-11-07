import React from 'react';
import { getServerSession } from 'next-auth';

// This is an example of using session on a React Server Component

const Home = async () => {
  const session = await getServerSession();
  return (
    <div className="flex flex-col items-center gap-4">
      <h4>NextJS Boilerplate</h4>
      {session?.user?.name ? (
        <div>User: {session.user.name}</div>
      ) : (
        <div>Not logged in</div>
      )}
      <p>*This is an example of using session on a React Server Component</p>
    </div>
  );
};
export default Home;
