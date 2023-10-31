import React from 'react';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

const page = async () => {
  const session = await getServerSession();
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  }
  return (
    <div className="flex min-h-screen flex-col items-center p-24">
      <h4>Protected route example page</h4>
      <p>You will only see it if you are authenticated</p>
    </div>
  );
};

export default page;
