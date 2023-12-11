import React from 'react';
import { headers } from 'next/headers';
import Card from '@/components/molecules/Card';
import Template from '@/components/templates/layouts/Template';

const ApiFromServer = async () => {
  const username = await fetch('http://localhost:3000/api/get-user', {
    method: 'GET',
    headers: headers(),
  }).then((res) => {
    return res.json();
  });
  const avatar = await fetch('http://localhost:3000/api/get-avatar', {
    method: 'GET',
    headers: headers(),
  }).then((res) => {
    return res.json();
  });

  return (
    <Template
      pageName="API from Server"
      pageDescription="Example of calling the getUser api/get-user on a server component"
    >
      <Card
        text={username?.name}
        imgSrc={avatar.avatar}
        imgAlt="user-avatar"
        avatar
      />
    </Template>
  );
};

export default ApiFromServer;
