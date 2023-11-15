import React from 'react';

const Protected = async () => {
  /* We will not use this approach, we are protecting this route using middleware.
  const session = await getServerSession();
  if (!session || !session.user) {
    redirect('/api/auth/signin');
  } */

  return (
    <div className="flex flex-col items-center gap-4">
      <h4>Protected route example page</h4>
      <p>You will only see it if you are authenticated</p>
    </div>
  );
};

export default Protected;
