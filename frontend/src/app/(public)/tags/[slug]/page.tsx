import MainContent from "@/components/layout/MainContent";
import { Suspense } from "react";
import { PostCardSkeleton } from "../../categories/_components/PostCardSkeleton";
import TaxonomyFilter from "@/components/common/ TaxonomyFilter";
import TaxonomyList from "@/components/common/TaxonomyList";
import CategorySelectSkeleton from "../../categories/_components/CategorySelectSkeleton";


async function TagPage({ params, searchParams }) {
  return (
    <MainContent>
      {/* Filter */}
      <div className="flex items-center justify-between mb-6">
        <Suspense fallback={<CategorySelectSkeleton />}>
          <TaxonomyFilter params={params} type="tag"/>
        </Suspense>
      </div>
      {/* Category-List */}
      <Suspense fallback={<PostCardSkeleton />}>
        <TaxonomyList type="tag" params={params} searchParams={searchParams} />
      </Suspense>
    </MainContent>
  );
}

export default TagPage;
