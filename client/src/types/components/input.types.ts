import type { IconType } from "react-icons";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
  Icon: IconType;
};
