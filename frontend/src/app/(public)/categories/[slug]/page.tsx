import MainContent from "@/components/layout/MainContent";
import CategoriesList from "../_components/CategoriesList";
import { Suspense } from "react";
import CategoryFilter from "../_components/CategoryFilter";
import CategorySelectSkeleton from "../_components/CategorySelectSkeleton";
import { PostCardSkeleton } from "../_components/PostCardSkeleton";

async function CategoriesPage({ params, searchParams }) {
  return (
    <main>
      <MainContent>
        {/* Filter */}
        <div className="flex items-center justify-between mb-6">
          <Suspense fallback={<CategorySelectSkeleton />}>
            <CategoryFilter params={params} />
          </Suspense>
        </div>
        {/* Category-List */}
        <Suspense fallback={<PostCardSkeleton/>}>
          <CategoriesList params={params} searchParams={searchParams} />
        </Suspense>
      </MainContent>
    </main>
  );
}

export default CategoriesPage;
