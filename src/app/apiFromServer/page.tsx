import React from 'react';
import { headers } from 'next/headers';
import CardMaker from '@/components/organisms/CardMaker';

const ApiFromServer = async () => {
  const data = await fetch('http://localhost:3000/api/getUser', {
    method: 'GET',
    headers: headers(),
  }).then((res) => {
    return res.json();
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <h4>Example of calling the getUser api/getUser on a server component</h4>
      <CardMaker text={`Name: ${data?.name}`} />
    </div>
  );
};

export default ApiFromServer;
