'use client';

import React from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';

// This is an example of using session on a Client Component

const AuthButton = () => {
  const { data: session } = useSession();

  return (
    <div className="flex flex-col items-center gap-4">
      {session ? session?.user?.name : 'Not signed in'}
      <br />
      {session ? (
        <button
          className="bg-[#1E5ADE] p-2"
          type="button"
          onClick={() => {
            signOut();
          }}
        >
          Sign out
        </button>
      ) : (
        <button
          className="bg-[#1E5ADE] p-2"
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
