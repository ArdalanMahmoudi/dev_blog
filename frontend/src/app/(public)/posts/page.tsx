
import PostList from "@/components/common/PostList";
import SiteSection from "@/components/common/SiteSection";
import MainContent from "@/components/layout/MainContent";

function PostsPage({searchParams}) {
  
  return (
    <main>
      <SiteSection>
        {/* section-title */}
        <div className="px-3.5">
          <h1 className="text-primary text-3xl mb-2">All Posts</h1>
          <p className="text-muted-foreground">15 posts</p>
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
