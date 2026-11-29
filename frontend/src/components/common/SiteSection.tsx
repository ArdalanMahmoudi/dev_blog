import React from "react";
import Container from "../layout/Container";

function SiteSection({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`py-8 sm:py-10 lg:py-12 ${className ?? ""}`}>
      <Container>{children}</Container>
    </section>
  );
}

export default SiteSection;