// src/components/InputField/InputField.tsx
import React, { useState } from 'react';
import classNames from 'classnames';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showClear?: boolean;
  type?: 'text' | 'password';
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  showClear = false,
  type = 'text',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputClasses = classNames(
    'rounded px-3 py-2 outline-none w-full transition-colors',
    {
      'border border-gray-300': variant === 'outlined' && !invalid,
      'border border-red-500': invalid,
      'bg-gray-100': disabled,
      'bg-gray-200': variant === 'filled',
      'bg-transparent': variant === 'ghost',
      'text-sm': size === 'sm',
      'text-base': size === 'md',
      'text-lg': size === 'lg',
    }
  );

  return (
    <div className="flex flex-col w-full">
      {label && <label className="mb-1 font-medium">{label}</label>}
      <div className="relative">
        <input
          className={inputClasses}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={invalid}
          type={type === 'password' && showPassword ? 'text' : type}
        />
        {showClear && value && (
          <button
            type="button"
            onClick={() => onChange && onChange({ target: { value: '' } } as any)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>
        )}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {helperText && !invalid && <span className="text-gray-500 text-sm mt-1">{helperText}</span>}
      {invalid && errorMessage && <span className="text-red-500 text-sm mt-1">{errorMessage}</span>}
    </div>
  );
};
