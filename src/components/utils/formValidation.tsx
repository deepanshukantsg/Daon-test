import * as yup from 'yup';

const validation = yup.object({
  test: yup.number().positive().integer(),
  firstName: yup.string(),
  lastName: yup.string(),
  email: yup.string().email().required('Required Field'),
  password: yup
    .string()
    .matches(
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,32}$/,
      'Your password must contain 1 special character, be at least 8 digits and no more than 32',
    )
    .required('Required Field'),
});

export default validation;
