import React from 'react';
import FormMaker, { Field } from '@/components/organisms/FormMaker';
import AuthButton from '@/components/organisms/AuthButton';
import Template from '@/components/templates/layouts/Template';
import { UserFormProps } from '@/components/utils/formValidation';

const fieldsList: Field<UserFormProps>[] = [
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

const RegisterForm = () => (
  <Template pageName='Sign Up' pageDescription='using react-hook-form'>
    <p>
      This form is an example of form validation and it only handles UI. <br />
      For proper API integration, please apply needed changes for API integration
    </p>
    <AuthButton />
    <FormMaker fieldsList={fieldsList} />
  </Template>
);

export default RegisterForm;
