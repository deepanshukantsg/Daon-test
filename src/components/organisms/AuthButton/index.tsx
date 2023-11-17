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
      text="Sign out"
      userName={session?.user?.name}
      textColor="white"
    />
  ) : (
    <UserNameButton
      action={signIn}
      text="Sign in"
      userName={session?.user?.name}
      textColor="white"
    />
  );
};

export default AuthButton;
