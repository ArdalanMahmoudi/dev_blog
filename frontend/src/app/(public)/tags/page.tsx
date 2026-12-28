import MainContent from "@/components/layout/MainContent";
import { getTags } from "@/lib/api/public";
import React from "react";
import TaxnomyCard from "../../../components/common/TaxonomyCard";
import SiteSection from "@/components/common/SiteSection";

async function TagPage() {
  const tags = await getTags();
  return (
    <div>
      <SiteSection>
        <div className="flex flex-col mb-6">
          <h1 className="text-3xl text-primary font-heading">Tags</h1>
          <p className="font-mono text-muted-foreground">
            Browse posts by topic.
          </p>
        </div>
      </SiteSection>
      <MainContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tags.map((t) => (
            <TaxnomyCard key={t.id} item={t} type="tag" />
          ))}
        </div>
      </MainContent>
    </div>
  );
}

export default TagPage;
