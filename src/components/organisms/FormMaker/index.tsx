'use client';

/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
// import Input from '@/components/atoms/Input';
import {
  userFormValidation,
  UserFormProps,
} from '@/components/utils/formValidation';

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
    // control,
    formState: { errors },
  } = useForm<UserFormProps>({
    mode: 'onChange',
    resolver: zodResolver(userFormValidation),
  });

  const onSubmit: SubmitHandler<UserFormProps> = (data) => {
    return console.log(data);
  };

  return (
    <form className="bg-gray p-8" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-4 ">
        {/* <Input control={control} name="test" rules={{ required: true }} /> */}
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
          <input defaultValue="@" {...register('email')} placeholder="email" />
          {errors.email && (
            <span className="text-red text-sm">{errors.email.message}</span>
          )}
        </div>
        <div className="flex flex-col">
          <input {...register('password')} placeholder="Password" />
          {errors.password && (
            <span className="text-red text-sm">{errors.password?.message}</span>
          )}
        </div>
        <div className="flex flex-col">
          <input
            {...register('confirmPassword')}
            placeholder="Confirm password"
          />
          {errors.confirmPassword && (
            <span className="text-red text-sm">
              {errors.confirmPassword?.message}
            </span>
          )}
        </div>
        <input type="submit" />
      </div>
    </form>
  );
};

FormMaker.defaultProps = defaultProps;

export default FormMaker;
