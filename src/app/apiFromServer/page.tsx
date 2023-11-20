import React from 'react';
import { headers } from 'next/headers';
import CardMaker from '@/components/organisms/CardMaker';
import PageHeader from '@/components/organisms/PageHeader';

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
    <>
      <PageHeader
        pageName="API from Server"
        pageDescription="Example of calling the getUser api/get-user on a server component"
      />
      <CardMaker
        text={username?.name}
        imgSrc={avatar.avatar}
        imgAlt="user-avatar"
        avatar
      />
    </>
  );
};

export default ApiFromServer;
