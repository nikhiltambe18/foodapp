import React from 'react';

const Input = ({ 
  label, 
  error, 
  id, 
  type = 'text', 
  className = '', 
  ...props 
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`px-4 py-2.5 bg-white border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-gray-900 placeholder:text-gray-400 ${
          error ? 'border-red-500' : 'border-gray-200'
        }`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
