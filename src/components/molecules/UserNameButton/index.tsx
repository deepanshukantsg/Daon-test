import React from 'react';
import ImageElement from '@/components/atoms/ImageElement';
import icons from 'assets/icons';
import Button from '../../atoms/Button/index';

type UserNameButtonProps = {
  action: () => void;
  text: string;
  userName: string;
};

const UserNameButton = ({ action, text, userName }: UserNameButtonProps) => {
  return (
    <div
      className={`flex items-center gap-1 pl-2 pr-2 ${
        userName && 'border-s-2 border-gray'
      }`}
    >
      {userName && (
        <>
          <p>{userName || 'Not signed in'}</p>
          <ImageElement
            imgSrc={icons.password.path}
            width={16}
            height={16}
            imgAlt="icon"
          />
        </>
      )}
      <Button action={action} text={text} />
    </div>
  );
};

export default UserNameButton;
