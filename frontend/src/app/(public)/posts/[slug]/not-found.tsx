import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full text-center my-8">
      <h1>Post not found</h1>
      <p>The post you're looking for doesn't exist.</p>
      <Link href={"/posts"} className="text-sm text-muted-foreground underline">Back to posts</Link>
    </div>
  )
}