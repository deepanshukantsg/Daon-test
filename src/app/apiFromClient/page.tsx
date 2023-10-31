/* eslint-disable react/jsx-one-expression-per-line */

'use client';

import React, { useEffect, useState } from 'react';

const ApiFromClient = () => {
  const [name, setName] = useState('');
  useEffect(() => {
    fetch('/api/getUser')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return setName(data.name);
      });
  }, []);

  return (
    <div>
      <h4>Example for calling the api get user on the client</h4>
      <p>Name: {name}</p>
    </div>
  );
};

export default ApiFromClient;
