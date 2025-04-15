import { Button } from "@/components/ui/button";
import { GradientButtonProps } from "@/types/types";
import Link from "next/link";
import React from 'react';


const CustomGradientButton: React.FC<GradientButtonProps> = ({
  name,
  link,
  onClick,
  size = 'md',
  className = '',
  gradientFrom = '#7C35C5',
  gradientTo = '#2739AA',
  disabled = false,
  icon,
}) => {
  // Size variants
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Common button styling
  const buttonClasses = `
    relative bg-black text-[#e7e1e1] font-medium transition-all duration-300 
    ${!disabled && 'hover:scale-105'} 
    ${sizeClasses[size]}
    ${className}
  `;

  const buttonContent = (
    <>
      {/* Left gradient border */}
      <div
        className="absolute top-1 bottom-1 left-0 w-[1px] rounded-l-full"
        style={{
          background: `linear-gradient(to bottom, ${gradientFrom}, ${gradientTo})`,
          opacity: disabled ? 0.6 : 1,
          borderRadius: '9999px'
        }}
      />

      {/* Right gradient border */}
      <div
        className="absolute top-1 bottom-1 right-0 w-[1px] rounded-r-full"
        style={{
          background: `linear-gradient(to bottom, ${gradientFrom}, ${gradientTo})`,
          opacity: disabled ? 0.6 : 1,
          borderRadius: '9999px'
        }}
      />

      {name} {icon && <span className="ml-2">{React.isValidElement(icon) ? icon : React.createElement(icon)} </span>}
    </>
  );

  // If disabled, return just the button with no link or click handler
  if (disabled) {
    return (
      <Button
        variant="default"
        disabled
        className={`${buttonClasses} opacity-50 cursor-not-allowed`}
      >
        {buttonContent}
      </Button>
    );
  }

  // If an onClick handler is provided without a link
  if (onClick && !link) {
    return (
      <Button
        variant="default"
        className={`relative ${buttonClasses}`}
        onClick={onClick}
      >
        {buttonContent}
      </Button>
    );
  }

  // If a link is provided (with or without onClick)
  if (link) {
    return (
      <Link href={link} target="_blank" passHref>
        <Button
          size={'lg'}
          className={buttonClasses}
          onClick={onClick}
        >
          {buttonContent}
        </Button>
      </Link>
    );
  }

  // Fallback case
  return (
  <Button
    variant="default"
    className={`relative ${buttonClasses}`}
  >
    {buttonContent}
  </Button>
);

};

export default CustomGradientButton;