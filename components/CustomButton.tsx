import Link from 'next/link';
import React from 'react';

interface CustomButtonProps {
  text?: string;
  color?: string;
  onClick?: () => void;
  className?: string;
  href?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({ 
  text = 'Selengkapnya', 
  color = '#0ea5e9',
  onClick,
  className = '',
  href = '/'
}) => {
  return (
    <Link
      href={href}
      data-layer="Frame 25" 
      className={`Frame25 p-4 rounded-[56px] inline-flex justify-center items-center gap-2.5 overflow-hidden cursor-pointer transition-opacity hover:opacity-90 ${className}`}
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      <div 
        data-layer="Selengkapnya" 
        className="Selengkapnya text-center justify-start text-white text-base font-bold font-['Formata-Medium'] leading-tight"
      >
        {text}
      </div>
    </Link>
  );
};

export default CustomButton;