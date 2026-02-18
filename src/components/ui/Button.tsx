import React from "react";
import "./ui.css";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

const Button = ({ variant = "primary", className = "", ...props }: ButtonProps) => {
  return (
    <button
      className={`btn btn-${variant} ${className}`}
      type={props.type ?? "button"}
      {...props}
    />
  );
};

export default Button;
