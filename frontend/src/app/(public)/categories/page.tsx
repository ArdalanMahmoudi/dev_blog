import MainContent from "@/components/layout/MainContent";
import React from "react";
import TaxnomyCard from "../../../components/common/TaxonomyCard";
import { getCategories } from "@/lib/api/public";
import SiteSection from "@/components/common/SiteSection";

async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <main>
      <SiteSection>
        <div className="flex flex-col mb-6">
          <h1 className="text-3xl text-primary font-heading">Categories</h1>
          <p className="font-mono text-muted-foreground">
            Browse posts by topic.
          </p>
        </div>
      </SiteSection>
      <MainContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <TaxnomyCard key={c.id} item={c} type="category" />
          ))}
        </div>
      </MainContent>
    </main>
  );
}

export default CategoriesPage;
