"use client"
import React from "react";
import PostDetails from "./post-details";
import { FormProvider, useForm } from "react-hook-form";
import CategoryCard from "./category-card";
import { Category, PostFormValues } from "@/types";
import CoverImageCard from "./cover-image-card";

function AdminPostform({categories}: {categories: Category[]}) {
  const methods = useForm<PostFormValues>();
  const onSubmit = (data) => {
    console.log(data);
    
  }
  return (
    <FormProvider {...methods} >
      <form onSubmit={methods.handleSubmit(onSubmit)} className="w-full">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
            {/* Left-side */}
          <div className="min-w-0 space-y-6 xl:col-span-8">
            <PostDetails />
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
