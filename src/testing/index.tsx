import React from 'react';

const meow = 'meow';

function Listing({ hello }) {
  if (meow) {
    return 'cat';
  }
  return <div>{hello}</div>;
}

export default Listing;
