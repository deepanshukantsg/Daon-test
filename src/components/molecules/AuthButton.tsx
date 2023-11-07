import React from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import Button from '../atoms/Button/index';

// This is an example of using session on a Client Component

const AuthButton = () => {
  const { data: session } = useSession();

  return (
    <div className="flex flex-col items-center gap-4">
      {session ? session?.user?.name : 'Not signed in'}
      <br />
      {session ? (
        <Button styles="bg-[#1E5ADE] p-2" action={signOut} text="Sign out" />
      ) : (
        <Button styles="bg-[#1E5ADE] p-2" action={signIn} text="Sign in" />
      )}
    </div>
  );
};

export default AuthButton;
