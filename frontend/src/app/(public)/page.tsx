import SiteSection from "@/components/common/SiteSection";
import Sidebar from "@/components/layout/Sidebar";
import { HeroSlider } from "./_components/HeroSlider";
import { Suspense } from "react";
import PostList from "../../components/common/PostList";
import { PostsSkeleton } from "./_components/PostsSkeleton";
import { getPosts } from "@/lib/api/public";


const LIMIT = 4;
const pageNumber = 1
export default async function Home({ searchParams }) {
  const postsSlide = await getPosts(pageNumber, LIMIT);

  return (
    <main>
      <SiteSection className="py-0!">
        <HeroSlider posts={postsSlide}/>
      </SiteSection>

      <SiteSection>
        <div className="mb-8">
          <h2 className="font-heading text-2xl md:text-3xl">Latest Posts</h2>
        </div>

        <div className="grid grid-cols-12 gap-x-0 gap-y-8 lg:gap-x-8">
          {/* Main Content */}
          <Suspense fallback={<PostsSkeleton count={4} />}>
            <PostList searchParams={searchParams} />
          </Suspense>

          {/* Sidebar */}
          <Sidebar />
        </div>
      </SiteSection>
    </main>
  );
}
