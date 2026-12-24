import MainContent from "@/components/layout/MainContent";
import { Suspense } from "react";
import TaxonomyFilter from "../../../../components/common/ TaxonomyFilter";
import CategorySelectSkeleton from "../_components/CategorySelectSkeleton";
import { PostCardSkeleton } from "../_components/PostCardSkeleton";
import TaxonomyList from "../../../../components/common/TaxonomyList";

async function CategoriesPage({ params, searchParams }) {
  return (
    <main>
      <MainContent>
        {/* Filter */}
        <div className="flex items-center justify-between mb-6">
          <Suspense fallback={<CategorySelectSkeleton />}>
            <TaxonomyFilter type="category" params={params} />
          </Suspense>
        </div>
        {/* Category-List */}
        <Suspense fallback={<PostCardSkeleton/>}>
          <TaxonomyList type="category" params={params} searchParams={searchParams} />
        </Suspense>
      </MainContent>
    </main>
  );
}

export default CategoriesPage;
