import { getCountPostPublished } from "@/lib/api/posts"


async function PostCount() {
    const postsCount = await getCountPostPublished()
  return (
    <p className="text-muted-foreground">{postsCount} posts</p>
  )
}

export default PostCount