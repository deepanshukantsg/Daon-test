'use client';

import React, { useEffect, useState } from 'react';
import Card from '@/components/molecules/Card';
import Template from '@/components/templates/layouts/Template';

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
    <Template
      pageName="API from Client"
      pageDescription="This is an example for calling the api/get-user on a client component"
    >
      <Card
        text={name}
        imgSrc={avatar}
        imgAlt={name}
        status="inactive"
        tagColor="blue"
        tagText="new"
        avatar
      />
    </Template>
  );
};

export default ApiFromClient;
