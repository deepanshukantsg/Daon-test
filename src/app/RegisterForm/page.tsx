import React from 'react';
import FormMaker, { Field } from '@/components/organisms/FormMaker';
import AuthButton from '@/components/organisms/AuthButton';
import Template from '@/components/templates/layouts/Template';
import { UserFormProps } from '@/components/utils/formValidation';

const fieldsList: Field<UserFormProps>[] = [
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
    <Template pageName="Sign Up" pageDescription="using react-hook-form">
      <p>
        This example only handles UI. For proper API integration, please apply
        needed changes for API integration
      </p>
      <FormMaker fieldsList={fieldsList} />
      <AuthButton />
    </Template>
  );
};

export default RegisterForm;
