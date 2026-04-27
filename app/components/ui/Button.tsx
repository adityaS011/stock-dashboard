import type { FC, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

const Button: FC<ButtonProps> = ({ variant = "primary", ...props }) => {
  return <button {...props} />;
};

export default Button;
