'use client';

/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { DevTool } from '@hookform/devtools';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  userFormValidation,
  UserFormProps,
} from '@/components/utils/formValidation';
import { FieldsListType } from '@/components/utils/commonTypes';
import Button from '@/components/atoms/Button';
import FormInput from '@/components/molecules/formElements/FormInput';

interface FormMakerRequiredProps {
  fieldsList: FieldsListType;
}
interface FormMakerOptionalProps {
  userName?: string;
}

type FormMakerProps = FormMakerRequiredProps & FormMakerOptionalProps;

const defaultProps: FormMakerOptionalProps = {
  userName: '',
};

const FormMaker = ({ userName, fieldsList }: FormMakerProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<UserFormProps>({
    mode: 'onChange',
    resolver: zodResolver(userFormValidation),
    defaultValues: {
      firstName: userName || 'leon',
      lastName: userName || 'john',
      email: '@',
      password: 'p',
      confirmPassword: 'confirm p',
    },
  });

  const onSubmit: SubmitHandler<UserFormProps> = (data) => {
    return console.log(data);
  };

  return (
    <>
      <form
        className="flex flex-col gap-4 bg-gray p-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        {fieldsList.map((field) => {
          return (
            <FormInput
              key={field.name}
              name={field.name}
              register={register}
              label={field.label}
              type={field.type}
              errors={errors}
              touchedFields={touchedFields}
              dirtyFields={dirtyFields}
            />
          );
        })}
        <Button text="Submit" action={() => {}} />
      </form>
      <DevTool control={control} />
    </>
  );
};

FormMaker.defaultProps = defaultProps;

export default FormMaker;
