"use client"
import { Category } from "@/types";
import { useRouter } from "next/navigation";


function CategorySelect({categories, currentSlug}:{categories:Category[], currentSlug:string}) {

const router = useRouter()
  return (
    <select value={currentSlug} onChange={(e) => {
      const slug = e.target.value
      router.push(slug ? `/categories/${slug}` : "/posts")
    }} className="border border-border px-6 py-2 font-mono" name="" id="">
      <option value="">all</option>
      {
        categories.map(c => (
            <option key={c.id} value={c.slug}>{c.name}</option>
        ))
      }
    </select>
  );
}

export default CategorySelect;
