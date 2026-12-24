import { ButtonProps } from "@/types/components/button.types";
import React from "react";

const buttonVarients = {
  primary: "bg-button hover:bg-button-hover text-foreground",
  secondary: "",
};

const Button = ({ children, className, varient = "primary" }: ButtonProps) => {
  return (
    <button className={`py-3 w-full rounded-md text-sm md:text-base capitalize font-medium transition-all duration-300 cursor-pointer active:scale-95 ${className} ${buttonVarients[varient]}`}>
      {children}
    </button>
  );
};

export default Button;
