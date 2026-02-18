import React from "react";
import "./ui.css";

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  title?: string;
  action?: React.ReactNode;
};

const Card = ({ title, action, className = "", children, ...props }: CardProps) => {
  return (
    <div className={`card ${className}`} {...props}>
      {(title || action) && (
        <div className="card-header">
          <h3>{title}</h3>
          {action}
        </div>
      )}
      <div className="card-body">{children}</div>
    </div>
  );
};

export default Card;
