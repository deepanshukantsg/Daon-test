/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { useForm, SubmitHandler, FieldValues } from 'react-hook-form';
import { DevTool } from '@hookform/devtools';
import { zodResolver } from '@hookform/resolvers/zod';
import { userFormValidation } from '@/components/utils/formValidation';
import { InputFieldType } from '@/components/utils/commonTypes';
import Button from '@/components/atoms/Button';
import FormInput from '@/components/molecules/formElements/FormInput';

interface FormMakerProps<
  _TFormValues extends FieldValues,
  TField extends InputFieldType,
> {
  fieldsList: TField[];
}

const FormMaker = <
  TFormValues extends FieldValues,
  TField extends InputFieldType,
>({
    fieldsList,
  }: FormMakerProps<TFormValues, TField>) => {
  const defaultValuesObject = (): Partial<TFormValues> => {
    const defaultValuesResult: Record<string, string> = {};
    fieldsList.forEach((field) => {
      defaultValuesResult[field.name] = field.defaultValue;
    });
    return defaultValuesResult as Partial<TFormValues>;
  };

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, touchedFields, dirtyFields },
  } = useForm<TFormValues>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    resolver: zodResolver(userFormValidation),
    defaultValues: defaultValuesObject(),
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
              errors={errors}
              touchedFields={touchedFields}
              dirtyFields={dirtyFields}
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
