import React from "react";

function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-360 px-4 sm:px-6 lg:px-8 xl:px-10 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}

export default Container;