import PostCount from "@/components/common/PostCount";
import PostList from "@/components/common/PostList";
import SiteSection from "@/components/common/SiteSection";
import MainContent from "@/components/layout/MainContent";
import { Suspense } from "react";

async function PostsPage({ searchParams }) {


  return (
    <main>
      <SiteSection>
        {/* section-title */}
        <div className="px-3.5">
          <h1 className="text-primary text-3xl mb-2">All Posts</h1>
          <Suspense fallback={<p>loading...</p>}>
            <PostCount/>
          </Suspense>
        </div>
      </SiteSection>
      <MainContent>
        {/* PostList */}
        <PostList searchParams={searchParams} />
      </MainContent>
    </main>
  );
}

export default PostsPage;
