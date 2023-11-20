'use client';

import React, { useEffect, useState } from 'react';
import CardMaker from '@/components/organisms/CardMaker';
import PageHeader from '@/components/organisms/PageHeader';

const ApiFromClient = () => {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    fetch('/api/get-user')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return setName(data.name);
      });
    fetch('/api/get-avatar')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return setAvatar(data.avatar);
      });
  }, []);

  return (
    <>
      <PageHeader
        pageName="API from Client"
        pageDescription="This is an example for calling the api/get-user on a client component"
      />
      <CardMaker
        text={name}
        imgSrc={avatar}
        imgAlt={name}
        status="inactive"
        tagColor="blue"
        tagText="new"
        avatar
      />
    </>
  );
};

export default ApiFromClient;
