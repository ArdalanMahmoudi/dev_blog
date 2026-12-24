import { getCountPostPublished } from "@/lib/api/public"


async function PostCount() {
    const postsCount = await getCountPostPublished()
  return (
    <p className="text-muted-foreground">{postsCount} posts</p>
  )
}

export default PostCount