"use client";
import { Category, Tag } from "@/types";
import { useRouter } from "next/navigation";

type TaxonomyListProps =
  | { item: Category[]; type: "category" }
  | { item: Tag[]; type: "tag" };

function TaxonomySelect({
  data,
  currentSlug,
}: {
  data: TaxonomyListProps;
  currentSlug: string;
}) {
  const router = useRouter();
  return (
    <select
      value={currentSlug}
      onChange={(e) => {
        const slug = e.target.value;
        router.push(
          slug
            ? data.type === "category"
              ? `/categories/${slug}`
              : `/tags/${slug}`
            : "/posts",
        );
      }}
      className="border border-border px-6 py-2 font-mono"
      name=""
      id=""
    >
      <option value="">all</option>
      {data.item.map((c) => (
        <option key={c.id} value={c.slug}>
          {c.name}
        </option>
      ))}
    </select>
  );
}

export default TaxonomySelect;
