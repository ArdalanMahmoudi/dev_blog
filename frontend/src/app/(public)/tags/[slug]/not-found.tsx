import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full text-center my-8">
      <h1>Tag not found</h1>
      <p>The Tag you're looking for doesn't exist.</p>
      <Link href={"/tags"} className="text-sm text-muted-foreground underline">Back to Tags</Link>
    </div>
  )
}