import React from 'react';
import Template from '@/components/templates/layouts/Template';

const Protected = async () => {
  /* We will not use this approach, we are protecting this route using middleware.
  const session = await getServerSession();
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  } */

  return (
    <Template
      pageName="Protected page"
      pageDescription="You will only see it if you are authenticated"
    >
      <p>* protected content *</p>
    </Template>
  );
};

export default Protected;
