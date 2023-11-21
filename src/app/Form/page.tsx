import React from 'react';
import FormMaker from '@/components/organisms/FormMaker';
import PageHeader from '@/components/organisms/PageHeader';

const SignUp = () => {
  return (
    <>
      <PageHeader pageName="Sign Up" pageDescription="using react-hook-form" />
      <FormMaker />
    </>
  );
};

export default SignUp;
