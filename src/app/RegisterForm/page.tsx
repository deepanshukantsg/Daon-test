import React from 'react';
import FormMaker from '@/components/organisms/FormMaker';
import { FieldsListType, InputFieldType } from '@/components/utils/commonTypes';
import AuthButton from '@/components/organisms/AuthButton';
import Template from '@/components/templates/layouts/Template';
import { UserFormProps } from '@/components/utils/formValidation';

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
    <Template pageName="Sign Up" pageDescription="using react-hook-form">
      <FormMaker<UserFormProps, InputFieldType> fieldsList={fieldsList} />
      <AuthButton />
    </Template>
  );
};

export default RegisterForm;
