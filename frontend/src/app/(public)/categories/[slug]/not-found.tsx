import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full text-center my-8">
      <h1>Category not found</h1>
      <p>The Category you're looking for doesn't exist.</p>
      <Link href={"/categories"} className="text-sm text-muted-foreground underline">Back to categories</Link>
    </div>
  )
}