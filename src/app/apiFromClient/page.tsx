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
    <div className="flex flex-col items-center gap-4">
      <h4>Example for calling the api/getUser on a client component</h4>
      <p>Name:{name}</p>
    </div>
  );
};

export default ApiFromClient;
