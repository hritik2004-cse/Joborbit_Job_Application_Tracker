import { LabelProps } from "@/types/components/label.types";
import React from "react";

const Label = ({ children, className }: LabelProps) => {
  return (
    <label className={`text-background/70 font-semibold md:font-medium text-xs md:text-sm ${className}`}>
      {children}
    </label>
  );
};

export default Label;
