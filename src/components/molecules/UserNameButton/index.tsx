import React from 'react';
import Button from '../../atoms/buttons/index';

const AuthButton = ({ action, text, userName }) => {
  return (
    <div className="flex flex-col items-center gap-1">
      <Button action={action} text={text} />
      {userName || 'Not signed in'}
    </div>
  );
};

export default AuthButton;
