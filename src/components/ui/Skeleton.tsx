import React from "react";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement> & {
  height?: number;
};

const Skeleton = ({ height = 16, style, ...props }: SkeletonProps) => {
  return (
    <div
      className="skeleton"
      style={{ height, ...style }}
      aria-hidden="true"
      {...props}
    />
  );
};

export default Skeleton;
