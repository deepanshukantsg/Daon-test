import React from 'react';
import PageInfo from '@/components/molecules/PageInfo';

const Protected = async () => {
  /* We will not use this approach, we are protecting this route using middleware.
  const session = await getServerSession();
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  } */

  return (
    <PageInfo
      pageName="Protected page"
      pageDescription="You will only see it if you are authenticated"
    />
  );
};

export default Protected;
