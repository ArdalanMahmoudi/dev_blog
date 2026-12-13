"use client";
import React, { useState } from "react";
import PostDetails from "./post-details";
import { FormProvider, useForm } from "react-hook-form";
import CategoryCard from "./category-card";
import { Category, PostFormValues } from "@/types";
import CoverImageCard from "./cover-image-card";
import { zodResolver } from "@hookform/resolvers/zod";
import { createPostSchema } from "@/app/schema";
import { createPost, uploadCover } from "@/lib/actions/admin";
import ContentField from "./content-field";
import { toast } from "../ui/toast";

function AdminPostform({ categories }: { categories: Category[] }) {
  // const [isPublished,setIsPublished] = useState<boolean>(false)
  const methods = useForm<PostFormValues>({
    resolver: zodResolver(createPostSchema),
    defaultValues: {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      categoryId: "",
      coverImage: undefined,
    },
  });

  const onSubmit = async (data: PostFormValues, published: boolean) => { 
    try {
      const urlImage = await uploadCover(data.coverImage);
      const result = await createPost({
        ...data,
        coverImage: urlImage,
        published,
      });
      if (!result.success) {
        toast.add({title:"Error", description: result.error, type: "error"});
        return
      }
      toast.add({
        title: "Post created",
        description: "Your post has been created successfully.",
        type: "success",
      });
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
            <PostDetails onSubmit={onSubmit} />
          </div>

          <div className="min-w-0 space-y-6 xl:col-span-4">
            {/* Publishing / Category / Cover Image */}
            <CategoryCard categories={categories} />
            <CoverImageCard />
          </div>
        </div>
      </form>
    </FormProvider>
  );
}

export default AdminPostform;
