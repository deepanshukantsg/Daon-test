'use client';

/* eslint-disable react/jsx-one-expression-per-line */

import { useState } from 'react';

const UserButton = ({
  getUserAction,
}: {
  getUserAction: () => Promise<string>;
}) => {
  const [name, setName] = useState('');

  return (
    <div className="flex flex-col items-center">
      <button
        className="bg-[#1E5ADE] p-2"
        type="button"
        onClick={async () => {
          setName(await getUserAction());
        }}
      >
        Get user name
      </button>
      {name && <p> User: {name}</p>}
    </div>
  );
};

export default UserButton;
