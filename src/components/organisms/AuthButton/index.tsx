'use client';

import React from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import UserNameButton from '@/components/molecules/UserNameButton';

// This is an example of using session on a Client Component.

const AuthButton = () => {
  const { data: session } = useSession();

  return session ? (
    <UserNameButton
      action={signOut}
      buttonText="Sign out"
      userName={session?.user?.name ?? ''}
    />
  ) : (
    <UserNameButton
      action={signIn}
      buttonText="Sign in"
      text="Login with your github account:"
    />
  );
};

export default AuthButton;
