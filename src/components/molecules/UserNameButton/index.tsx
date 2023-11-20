import React from 'react';
import Paragraph from '@/components/atoms/texts/Paragraph';
import ImageElement from '@/components/atoms/ImageElement';
import icons from 'assets/icons';
import Button from '../../atoms/Button/index';

const UserNameButton = ({
  action, text, userName, textColor,
}) => {
  return (
    <div
      className={`flex items-center gap-1 pl-2 pr-2 ${
        userName && 'border-s-2 border-gray'
      }`}
    >
      {userName && (
        <>
          <Paragraph text={userName || 'Not signed in'} textColor={textColor} />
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
