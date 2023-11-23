import React from 'react';
import FormMaker from '@/components/organisms/FormMaker';
import PageHeader from '@/components/organisms/PageHeader';
import { FieldsListType } from '@/components/utils/commonTypes';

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
      <PageHeader pageName="Sign Up" pageDescription="using react-hook-form" />
      <FormMaker fieldsList={fieldsList} />
    </>
  );
};

export default RegisterForm;
