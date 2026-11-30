import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'featured' | 'ghost';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  variant = 'default',
  onClick
}) => {
  const baseStyles = "transition-all duration-300 overflow-hidden";
  
  const variants = {
    default: "bg-white border border-slate-200 rounded-2xl hover:shadow-xl hover:border-indigo-300",
    featured: "bg-gradient-to-br from-indigo-50 to-cyan-50 border-2 border-indigo-200 rounded-3xl shadow-xl shadow-indigo-200/50",
    ghost: "bg-slate-50 border border-slate-100 rounded-2xl"
  };

  return (
    <div 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};