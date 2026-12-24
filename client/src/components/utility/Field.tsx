import { FieldProps } from "@/types/components/field.types";

const Field = ({ children }: FieldProps) => {
  return <article className="flex flex-col gap-1">{children}</article>;
};

export default Field;
