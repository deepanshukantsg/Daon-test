import React from 'react';
import FormMaker from '@/components/organisms/FormMaker';
import PageHeader from '@/components/organisms/PageHeader';
import { FieldsListType } from '@/components/utils/commonTypes';

const fieldsList: FieldsListType = [
  {
    name: 'firstName',
    label: 'First Name',
  },
  {
    name: 'lastName',
    label: 'Last Name',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
  },
  {
    name: 'password',
    label: 'Password',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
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
