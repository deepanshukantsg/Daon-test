import React from 'react';
import PageHeader from '@/components/organisms/PageHeader';

const Protected = async () => {
  /* We will not use this approach, we are protecting this route using middleware.
  const session = await getServerSession();
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  } */

  return (
    <div className="flex flex-col items-center gap-4">
      <PageHeader
        pageName="Protected page"
        pageDescription="You will only see it if you are authenticated"
      />
    </div>
  );
};

export default Protected;
