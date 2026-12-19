"use client";
import PostDetails from "./post-details";
import { FormProvider, useForm } from "react-hook-form";
import CategoryCard from "./category-card";
import { Category, Post, UpdatePostValues } from "@/types";
import CoverImageCard from "./cover-image-card";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPostSchema, updatePostSchema } from "@/app/schema";
import {
  createPost,
  deleteCover,
  updatePost,
  uploadCover,
} from "@/lib/actions/admin";
import { toast } from "../ui/toast";

type AdminPostformProps = {
  categories: Category[];
} & ({ mode: "create"; post: never } | { mode: "edit"; post?: Post });

function AdminPostform({ categories, post, mode }: AdminPostformProps) {
  const isEdit = mode === "edit";
  const methods = useForm<UpdatePostValues>({
    resolver: zodResolver(isEdit ? updatePostSchema : createPostSchema),
    defaultValues: {
      title: post?.title ?? "",
      slug: post?.slug ?? "",
      excerpt: post?.excerpt ?? "",
      content: post?.content ?? "",
      categoryId: post?.categoryId ? String(post?.categoryId) : "",
      coverImage: post?.coverImage ?? undefined,
    },
  });

  const onSubmit = async (data: UpdatePostValues, published: boolean) => {
    let uploadImageUrl: string | null = null;
    try {
      const urlImage =
        data.coverImage instanceof File
          ? (uploadImageUrl = await uploadCover(data.coverImage))
          : data.coverImage; // if cover type === file => upload ; else type coevr === string -> cover;

      const result =
        mode === "create"
          ? await createPost({
              ...data,
              coverImage: urlImage,
              published,
            })
          : await updatePost(
              { ...data, coverImage: urlImage, published },
              post.id,
            );

      if (!result.success) {
        toast.add({ title: "Error", description: result.error, type: "error" });
        await deleteCover(urlImage);
        if (uploadImageUrl) {
          try {
            await deleteCover(uploadImageUrl);
          } catch (error) {
            console.error("Image delete failed: ", error);
          }
        }
        return;
      }
      toast.add({
        title: mode === "create" ? "Post created" : "Post update ",
        description:
          mode === "create"
            ? "Your post has been created successfully."
            : "Your post has been updated successfully.",
        type: "success",
      });

      if (mode === "create") {
        methods.reset({
          title: "",
          excerpt: "",
          categoryId: "",
          content: "",
          coverImage: undefined,
          slug:""
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit((data) => onSubmit(data, false))}
        className="w-full"
      >
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Left-side */}
          <div className="min-w-0 space-y-6 xl:col-span-8">
            <PostDetails onSubmit={onSubmit} mode={mode} />
          </div>

          <div className="min-w-0 space-y-6 xl:col-span-4">
            {/* Publishing / Category / Cover Image */}
            <CategoryCard categories={categories} />
            <CoverImageCard
              url={mode === "edit" ? post.coverImage : undefined}
            />
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export default AdminPostform;
