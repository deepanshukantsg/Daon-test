import React from 'react';
import { getServerSession } from 'next-auth';
import Template from '@/components/templates/layouts/Template';
import Card from '@/components/molecules/Card';

const Protected = async () => {
  const session = await getServerSession();
  /* We will not use this approach, we are protecting this route using middleware.
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  } */

  return (
    <Template
      pageName='Protected page'
      pageDescription='You will only see it if you are authenticated'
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
      <p>* This is one example of using session on a React Server Component</p>
    </Template>
  );
};

export default Protected;
