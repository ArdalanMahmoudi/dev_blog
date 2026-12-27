import { PaginationDemo } from "@/components/common/Pagination";
import EmptyPosts from "@/components/common/EmptyPosts";
import HorizontalTaxonomyCard from "./HorizontalTaxonomyCard";
import { getCategoryPosts, getTagPosts } from "@/lib/api/public";

const LIMIT = 10;
async function TaxonomyList({
  params,
  searchParams,
  type,
}: {
  type: "category" | "tag";
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; limit?: string }>;
}) {
  const { slug } = await params;
  const { page, limit } = await searchParams;

  const parsedLimit = Number(limit);
  const pageLimit = Number.isInteger(parsedLimit) ? parsedLimit : LIMIT;
  const parsedNumber = Number(page);
  const pageNumber =
    Number.isInteger(parsedNumber) && parsedNumber >= 1 ? parsedNumber : 1;

  const posts =
    type === "category"
      ? await getCategoryPosts(slug, pageNumber, pageLimit)
      : await getTagPosts(slug, pageNumber, pageLimit);
  const totalPage = Math.ceil(posts.total / (pageLimit));

  return (
    <div className="col-span-12 lg:col-span-8 ">
      {posts.total === 0 ? (
        <EmptyPosts />
      ) : (
        <>
          <div className="flex flex-col gap-y-6 mt-6 mb-10">
            {posts.data.map((p) => (
              <HorizontalTaxonomyCard key={p.id} post={p} />
            ))}
          </div>
          <PaginationDemo page={pageNumber} totalPage={totalPage} />
        </>
      )}
    </div>
  );
}

export default TaxonomyList;
