import QuickActions from "@/components/admin/quick-actions";
import RecentPosts from "@/components/admin/recent-posts";
import StatsCard from "@/components/admin/StatsCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  FileEdit,
  FolderOpen,
} from "lucide-react";
import { getAccessToken } from "@/lib/auth";

async function DashboardPage() {
  const cookie = await getAccessToken()
  console.log("cookie", cookie);
  
  return (
    <div className="space-y-6 py-5 md:py-6">

      {/* stats-card */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total Posts" value={120} icon={FileText} />
        <StatsCard title="Published" value={98} icon={CheckCircle2}/>
        <StatsCard title="Drafts" value={22} icon={FileEdit} />
        <StatsCard title="Categories" value={12} icon={FolderOpen}/>
      </div>

      {/*  content */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">

        {/* recent-posts */}
        <section className="min-w-0 space-y-4 xl:col-span-8">

          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                Recent Posts
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Your latest blog posts.
              </p>
            </div>

            <Link
              href="/admin/posts"
              className="group flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              View All
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <RecentPosts />
        </section>

        {/* quick-actions */}
        <section className="min-w-0 xl:col-span-4">
          <QuickActions />
        </section>

      </div>
    </div>
  );
}

export default DashboardPage;