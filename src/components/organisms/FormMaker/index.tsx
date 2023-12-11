'use client';

/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import {
  useForm,
  SubmitHandler,
  FieldValues,
  Path,
  DeepMap,
  FieldErrors,
} from 'react-hook-form';
import { DevTool } from '@hookform/devtools';
import { zodResolver } from '@hookform/resolvers/zod';
import { userFormValidation } from '@/components/utils/formValidation';
import { InputFieldType } from '@/components/utils/componentTypes';
import Button from '@/components/atoms/Button';
import FormInput from '@/components/molecules/formElements/FormInput';

export type Field<TFormValues> = {
  name: Path<TFormValues>;
} & Omit<InputFieldType, 'name'>;

interface FormMakerProps<TFormValues extends FieldValues> {
  fieldsList: Field<TFormValues>[];
}

const FormMaker = <TFormValues extends FieldValues>({
  fieldsList,
}: FormMakerProps<TFormValues>) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<TFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    resolver: zodResolver(userFormValidation),
  });

  const onSubmit: SubmitHandler<TFormValues> = (data) => {
    console.log(data);
    return data;
  };

  return (
    <>
      <form
        className="flex flex-col gap-4 bg-gray p-8"
        onSubmit={handleSubmit(onSubmit)}
      >
        {fieldsList.map((field) => {
          return (
            <FormInput<TFormValues>
              key={field.name}
              name={field.name}
              register={register}
              label={field.label}
              type={field.type}
              errors={errors as Partial<DeepMap<TFormValues, FieldErrors>>}
              touchedFields={
                touchedFields as Partial<DeepMap<TFormValues, boolean>>
              }
              dirtyFields={
                dirtyFields as Partial<DeepMap<TFormValues, boolean>>
              }
            />
          );
        })}
        <Button type="submit" text="Submit" action={() => {}} />
      </form>
      <DevTool control={control} />
    </>
  );
};

export default FormMaker;
