import { PaginationDemo } from "@/components/common/Pagination";
import PostCard from "@/components/common/PostCard";
import { getPosts } from "@/lib/api/public";
import { Paginated, Post } from "@/types";
import { notFound } from "next/navigation";

const LIMIT = 4;
async function PostList({ searchParams }) {

  
  const {page, limit} = await searchParams;
  const parsedNumber = Number(page);
  const pageNumber =
    Number.isInteger(parsedNumber) && parsedNumber >= 1 ? parsedNumber : 1;
  const posts:Paginated<Post> = await getPosts(pageNumber, limit ? limit : LIMIT);
  const totalPage = Math.ceil(posts.total / LIMIT);

  return (
    <>
      {pageNumber > totalPage ? (
        notFound()
      ) : (
        <div className="col-span-12 lg:col-span-8">
          <div className="mb-10 grid min-w-0 grid-cols-12 gap-4 sm:gap-6">
            {posts.data.map((post: Post) => (
              <PostCard
                key={post.id}
                author={post.author}
                coverImage={post.coverImage}
                publishedAt={post.publishedAt}
                slug={post.slug}
                title={post.title}
              />
            ))}
          </div>
          <PaginationDemo page={pageNumber} totalPage={totalPage} />
        </div>
      )}
    </>
  );
}

export default PostList;
