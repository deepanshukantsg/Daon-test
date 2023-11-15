'use client';

import React, { useEffect, useState } from 'react';
import CardMaker from '@/components/organisms/CardMaker';
import PageHeader from '@/components/organisms/PageHeader';

const ApiFromClient = () => {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    fetch('/api/getUser')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return setName(data.name);
      });
    fetch('/api/getAvatar')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return setAvatar(data.avatar);
      });
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <PageHeader
        pageName="API from Client"
        pageDescription="This is an example for calling the api/getUser on a client component"
      />
      <CardMaker
        text={`Name: ${name}`}
        imgSrc={avatar}
        imgAlt={name}
        status="inactive"
        tagColor="blue"
        tagText="new"
      />
    </div>
  );
};

export default ApiFromClient;
