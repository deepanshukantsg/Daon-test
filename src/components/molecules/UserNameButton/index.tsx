import React from 'react';
import Paragraph from '@/components/atoms/texts/Paragraph';
import Button from '../../atoms/Button/index';

const AuthButton = ({
  action, text, userName, textColor,
}) => {
  return (
    <div className="flex items-center gap-1 border-s-2 border-gray pl-2 pr-2">
      <Paragraph text={userName || 'Not signed in'} textColor={textColor} />
      <Button action={action} text={text} />
    </div>
  );
};

export default AuthButton;
