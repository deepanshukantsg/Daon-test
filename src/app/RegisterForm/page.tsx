import React from 'react';
import FormMaker from '@/components/organisms/FormMaker';
import PageInfo from '@/components/molecules/PageInfo';
import { FieldsListType } from '@/components/utils/commonTypes';
import AuthButton from '@/components/organisms/AuthButton';

const fieldsList: FieldsListType = [
  {
    name: 'firstName',
    label: 'First Name',
    defaultValue: 'jhon',
  },
  {
    name: 'lastName',
    label: 'Last Name',
    defaultValue: 'doe',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    defaultValue: '@',
  },
  {
    name: 'password',
    label: 'Password',
    defaultValue: '',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
    defaultValue: '',
  },
];

const RegisterForm = () => {
  return (
    <>
      <PageInfo pageName="Sign Up" pageDescription="using react-hook-form" />
      <FormMaker fieldsList={fieldsList} />
      <AuthButton />
    </>
  );
};

export default RegisterForm;
