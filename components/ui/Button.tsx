'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  className?: string;
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

const variantClasses = {
  primary:
    'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25',
  secondary:
    'border border-white/20 bg-white/5 text-white hover:bg-white/10',
  ghost:
    'text-gray-400 hover:text-white',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  icon,
  className,
}: ButtonProps) {
  const classes = cn(
    'rounded-xl font-medium transition-all duration-300 inline-flex items-center gap-2 active:scale-[0.98] cursor-pointer',
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
