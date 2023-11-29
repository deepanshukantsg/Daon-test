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

interface FormMakerProps {
  fieldsList: FieldsListType;
}

const FormMaker = ({ fieldsList }: FormMakerProps) => {
  const defaultValuesObject = () => {
    const defaultValuesResult: Record<string, string> = {};
    fieldsList.forEach((field) => {
      defaultValuesResult[field.name] = field.defaultValue;
    });
    return defaultValuesResult as UserFormProps;
  };

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<UserFormProps>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    resolver: zodResolver(userFormValidation),
    defaultValues: defaultValuesObject(),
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
        <Button
          type="submit"
          text="Submit"
          action={() => {
            console.log(data);
          }}
        />
      </form>
      <DevTool control={control} />
    </>
  );
};

export default FormMaker;
