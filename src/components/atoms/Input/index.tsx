/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { useController, UseControllerProps } from 'react-hook-form';

type FormValues = {
  test: string;
};

const Input = ({ control, name, rules }: UseControllerProps<FormValues>) => {
  const { field, fieldState } = useController({ control, name, rules });
  console.log(field, fieldState);
  return (
    <div>
      <input {...field} placeholder={name} />
      <p className="text-red text-sm">{fieldState.isTouched && 'Touched'}</p>
      <p className="text-red text-sm">{fieldState.isDirty && 'Dirty'}</p>
      <p className="text-red text-sm">
        {fieldState.invalid && 'Invalid characters'}
      </p>
    </div>
  );
};

export default Input;
