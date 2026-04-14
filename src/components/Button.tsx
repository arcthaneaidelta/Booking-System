import { motion } from 'framer-motion';
import React from 'react';

interface ButtonProps extends React.ComponentPropsWithoutRef<typeof motion.button> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

const Button = ({ variant = 'primary', children, ...props }: ButtonProps) => {
  const getStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: 'var(--text-primary)',
          color: 'var(--bg-primary)',
          border: 'none',
        };
      case 'secondary':
        return {
          background: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          border: 'none',
        };
      case 'outline':
        return {
          background: 'transparent',
          color: 'var(--text-primary)',
          border: '1px solid var(--border)',
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: 'var(--text-primary)',
          border: 'none',
        };
      default:
        return {};
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      style={{
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        fontSize: '0.875rem',
        fontWeight: 500,
        fontFamily: 'var(--font-sans)',
        cursor: 'pointer',
        transition: 'box-shadow 0.3s ease',
        boxShadow: variant === 'primary' ? 'var(--shadow-soft)' : 'none',
        ...getStyles(),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        ...props.style
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
