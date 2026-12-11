import React from 'react';

const Button = ({ children, type = 'button', onClick, fullWidth = false, disabled = false, variant = 'primary' }) => {
  const widthClass = fullWidth ? 'w-full' : '';

  const variantClasses = {
    primary: 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs focus:ring-rose-500 active:scale-[0.99]',
    secondary: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 focus:ring-slate-400',
    outline: 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex justify-center items-center gap-2 py-2 px-4 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed select-none ${variantClasses[variant] || variantClasses.primary} ${widthClass}`}
    >
      {children}
    </button>
  );
};

export default Button;
