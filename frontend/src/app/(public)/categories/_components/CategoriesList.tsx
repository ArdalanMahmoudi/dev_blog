import { PaginationDemo } from "@/components/common/Pagination";
import EmptyPosts from "@/components/common/EmptyPosts";
import PostCard from "./PostCard";
import { getCategoryPosts } from "@/lib/api/admin";

const LIMIT = 10;
async function CategoriesList({ params, searchParams }) {
  const { slug } = await params;
  const { page, limit } = await searchParams;

  const parsedNumber = Number(page);
  const pageNumber =
    Number.isInteger(parsedNumber) && parsedNumber >= 1 ? parsedNumber : 1;

  const posts = await getCategoryPosts(slug, pageNumber, limit ?? LIMIT);
  const totalPage = Math.ceil(posts.total / (limit ?? LIMIT));
  console.log(posts.total);

  return (
    <div className="col-span-12 lg:col-span-8 ">
      {posts.total === 0 ? (
        <EmptyPosts />
      ) : (
        <>
          <div className="flex flex-col gap-y-6 mt-6 mb-10">
            {posts.data.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
          <PaginationDemo page={pageNumber} totalPage={totalPage} />
        </>
      )}
    </div>
  );
}

export default CategoriesList;
