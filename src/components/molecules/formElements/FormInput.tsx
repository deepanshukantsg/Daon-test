/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import {
  DeepMap,
  FieldErrors,
  FieldValues,
  Path,
  UseFormRegister,
} from 'react-hook-form';
import Input, { InputProps } from '@/components/atoms/Input';

type FormInputRequiredProps<TFormValues> = {
  name: Path<TFormValues>;
} & Omit<InputProps, 'name'>;

type FormInputOptionalProps<TFormValues extends FieldValues> = {
  label?: string;
  register?: UseFormRegister<TFormValues>;
  errors?: Partial<DeepMap<TFormValues, FieldErrors>>;
  touchedFields?: Partial<DeepMap<TFormValues, boolean>>;
  dirtyFields?: Partial<DeepMap<TFormValues, boolean>>;
};
interface FormInputProps<TFormValues extends FieldValues>
  extends FormInputRequiredProps<TFormValues>,
    FormInputOptionalProps<TFormValues> {}

const defaultProps = {
  label: '',
  register: () => {},
  errors: {},
  touchedFields: {},
  dirtyFields: {},
};

const FormInput = <TFormValues extends FieldValues>({
  name,
  register,
  placeholder,
  type,
  label,
  errors,
  touchedFields,
  dirtyFields,
}: FormInputProps<TFormValues>) => {
  return (
    <div className="flex flex-col">
      {label && <label htmlFor={name}>{label}</label>}
      <Input
        name={name}
        placeholder={placeholder}
        {...(type && { type })}
        {...(register && register(name))}
      />
      {errors?.[name] && (
        <span className="text-red text-sm">{errors[name]?.message}</span>
      )}
      {touchedFields?.[name] && (
        <span className="text-red text-sm">touched</span>
      )}
      {dirtyFields?.[name] && <span className="text-red text-sm">dirty</span>}
    </div>
  );
};

FormInput.defaultProps = defaultProps;

export default FormInput;
