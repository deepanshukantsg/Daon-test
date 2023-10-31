'use client';

import React from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';

const AuthButton = () => {
  const { data: session } = useSession();

  return (
    <div>
      {session ? session?.user?.name : 'Not signed in'}
      <br />
      {session ? (
        <button
          type="button"
          onClick={() => {
            signOut();
          }}
        >
          Sign out
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            signIn();
          }}
        >
          Sign in
        </button>
      )}
    </div>
  );
};

export default AuthButton;
