import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';

const Protected = async () => {
  /* We will not use this approach, we are protecting this route using middleware.
  const session = await getServerSession();
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  } */

  return (
    <PageHeader
      pageName="Protected page"
      pageDescription="You will only see it if you are authenticated"
    />
  );
};

export default Protected;
