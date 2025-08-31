import { useState } from 'react';

export const useForm = (initialValues, schema, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues({
      ...values,
      [name]: type === 'checkbox' ? checked : value,
    });

    try {
      schema.parse({ ...values, [name]: value });
      setErrors({ ...errors, [name]: '' });
    } catch (error) {
      setErrors({ ...errors, [name]: error.errors[0].message });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      schema.parse(values);
      onSubmit(values);
      setErrors({});
    } catch (error) {
      const formattedErrors = error.errors.reduce((acc, err) => ({
        ...acc,
        [err.path[0]]: err.message,
      }), {});
      setErrors(formattedErrors);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, handleChange, handleSubmit, resetForm };
};