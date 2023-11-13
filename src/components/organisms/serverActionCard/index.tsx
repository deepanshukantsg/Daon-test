'use client';

import React, { useState } from 'react';
import UserNameButton from '@/components/molecules/UserNameButton';

const UserButton = ({
  getUserAction,
}: {
  getUserAction: () => Promise<string>;
}) => {
  const [name, setName] = useState('');

  return (
    <div className="flex flex-col items-center gap-4">
      <UserNameButton
        action={async () => {
          setName(await getUserAction());
        }}
        text="Get user name"
        userName={name}
      />
    </div>
  );
};

export default UserButton;
