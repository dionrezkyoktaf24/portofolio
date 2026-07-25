'use client';

import { motion } from 'framer-motion';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import type { HTMLMotionProps } from 'framer-motion';

interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  children: ReactNode;
}

type AnchorProps = BaseButtonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a' };
type NativeButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button' };

type ButtonProps = AnchorProps | NativeButtonProps;

const variantStyles: Record<NonNullable<BaseButtonProps['variant']>, string> = {
  primary: 'bg-accent text-white hover:bg-violet-500',
  secondary: 'border border-border bg-surface text-text hover:border-accent hover:text-accent',
  ghost: 'text-text hover:text-accent',
};

export default function Button({ variant = 'primary', className = '', children, as = 'button', ...rest }: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${variantStyles[variant]} ${className}`;

  if (as === 'a') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement> & HTMLMotionProps<'a'>;
    return (
      <motion.a
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className={classes}
        {...anchorProps}
      >
        {children}
      </motion.a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement> & HTMLMotionProps<'button'>;
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={classes}
      {...buttonProps}
    >
      {children}
    </motion.button>
  );
}
