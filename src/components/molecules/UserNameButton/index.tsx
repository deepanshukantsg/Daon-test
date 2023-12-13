import React from 'react';
import ImageElement from '@/components/atoms/ImageElement';
import Button from '@/components/atoms/Button/index';
import {
  UserNameButtonOptionalProps,
  UserNameButtonProps,
} from '@/components/utils/componentTypes';
import icons from '../../../assets/icons/index';

const defaultProps: UserNameButtonOptionalProps = {
  text: '',
  userName: '',
};

const UserNameButton = ({
  action,
  text,
  buttonText,
  userName,
}: UserNameButtonProps) => {
  return (
    <div className="flex items-center justify-center gap-1 pl-2 pr-2">
      <Button action={action} text={buttonText} />
      {userName ? (
        <>
          <div>
            <p>You are logged as</p>
            <p>{userName}</p>
          </div>
          <ImageElement
            imgSrc={icons.password.path}
            width={16}
            height={16}
            imgAlt="icon"
          />
        </>
      ) : (
        <p>{text && text}</p>
      )}
    </div>
  );
};

UserNameButton.defaultProps = defaultProps;

export default UserNameButton;
