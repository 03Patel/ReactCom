// src/components/InputField/InputField.stories.tsx
import React, { useState } from 'react';
import { InputField } from './InputField';

export default {
  title: 'Components/InputField',
  component: InputField,
};

export const Default = () => {
  const [value, setValue] = useState('');
  return (
    <InputField
      label="Name"
      placeholder="Enter your name"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      helperText="Helper text"
      showClear
    />
  );
};

export const Password = () => {
  const [value, setValue] = useState('');
  return (
    <InputField
      label="Password"
      placeholder="Enter password"
      type="password"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      showClear
    />
  );
};

export const ErrorState = () => (
  <InputField
    label="Email"
    placeholder="Enter email"
    value=""
    invalid
    errorMessage="Invalid email address"
  />
);
