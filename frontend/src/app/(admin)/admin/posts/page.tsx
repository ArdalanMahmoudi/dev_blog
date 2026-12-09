import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

function PostsPage() {
  return (
    <div className="space-y-6 py-5 md:py-6">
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

    </div>
  )
}

export default PostsPage