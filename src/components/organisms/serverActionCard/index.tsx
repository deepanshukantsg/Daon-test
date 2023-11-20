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
    <UserNameButton
      action={async () => {
        setName(await getUserAction());
      }}
      text="Get user name"
      textColor="black"
      userName={name}
    />
  );
};

export default UserButton;
