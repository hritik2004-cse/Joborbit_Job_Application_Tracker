import React from "react";
import { InputProps } from "@/types/components/input.types";

const Input = ({ className, placeholder, type, Icon, ...rest }: InputProps) => {
  return (
    <div className="h-full w-full relative flex items-center justify-center">
      {Icon && <Icon className="text-xl md:text-2xl text-button absolute left-3" />}
      <input
        className={`py-3 w-full placeholder:text-input/50 placeholder:font-semibold pl-10 text-background font-medium border-2 border-input/50 rounded-md active:border-button outline-button text-sm md:text-base focus:border-button hover:border-button-hover transition-all duration-300 ${className}`}
        placeholder={placeholder}
        type={type}
        {...rest}
      />
    </div>
  );
};

export default Input;
