import React from 'react';

const meow = 'meow';

function Listing({ hello }) {
  if (meow) {
    return 'cat';
  }
  return (
    <div>
      {hello}
      <Foo variant="stuff" />
      {showButton && <Button />}
    </div>
  );
}

export default Listing;
