import React from 'react';
import ImageElement from '@/components/atoms/ImageElement';
import icons from 'assets/icons';
import Button from '../../atoms/Button/index';

interface UserNameButtonRequiredProps {
  action: () => void;
  buttonText: string;
}
interface UserNameButtonOptionalProps {
  userName?: string;
  text?: string;
}

interface UserNameButtonProps
  extends UserNameButtonRequiredProps,
    UserNameButtonOptionalProps {}

const defaultProps = {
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
    <div
      className={`flex items-center gap-1 pl-2 pr-2 ${
        userName && 'border-s-2 border-gray'
      }`}
    >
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
      <Button action={action} text={buttonText} />
    </div>
  );
};

UserNameButton.defaultProps = defaultProps;

export default UserNameButton;
