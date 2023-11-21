'use client';

/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Input from '@/components/atoms/Input';
import schema from '@/components/utils/formValidation';

type Inputs = {
  test: number;
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
};

interface FormMakerProps {
  userName?: string;
}

const defaultProps: FormMakerProps = {
  userName: '',
};

const FormMaker = ({ userName }: FormMakerProps) => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<Inputs>({ mode: 'onChange', resolver: yupResolver(schema) });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    return console.log(data);
  };

  console.log(watch('email'));

  return (
    <form className="bg-gray p-8" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-4 ">
        <Input control={control} name="test" rules={{ required: true }} />
        <input
          defaultValue={userName || null}
          {...register('firstName')}
          placeholder="First Name"
        />
        <input
          defaultValue={userName || null}
          {...register('lastName')}
          placeholder="Last Name"
        />
        <div className="flex flex-col">
          <input
            defaultValue="@"
            {...register('email', { required: 'This field is required' })}
            placeholder="email"
          />
          {errors.email && (
            <span className="text-red text-sm">{errors.email.message}</span>
          )}
        </div>
        <div className="flex flex-col">
          <input
            {...register('password', {
              required: 'This field is required',
              minLength: { value: 4, message: 'Min length is 4' },
            })}
            placeholder="password"
          />
          {errors.password && (
            <span className="text-red text-sm">{errors.password?.message}</span>
          )}
        </div>
        <input type="submit" />
      </div>
    </form>
  );
};

FormMaker.defaultProps = defaultProps;

export default FormMaker;
