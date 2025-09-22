import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;
export default function Button({ children, className = '', ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-xl px-4 py-2 font-medium shadow-sm hover:opacity-90 active:scale-[0.99] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
