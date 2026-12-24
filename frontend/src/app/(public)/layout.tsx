import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getCategories } from "@/lib/api/public";

import React from "react";

async function layout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories()
  return (
    <>
      <Header categories={categories}/>
      {children}
      <Footer/>
    </>
  );
}

export default layout;
