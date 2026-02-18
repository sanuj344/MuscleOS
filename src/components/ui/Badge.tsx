import React from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
};

const Badge = ({ variant = "default", className = "", ...props }: BadgeProps) => {
  const variantClass = variant === "default" ? "" : variant;
  return <span className={`badge ${variantClass} ${className}`} {...props} />;
};

export default Badge;
