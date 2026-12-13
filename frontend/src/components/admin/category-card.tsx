import React, { use } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { FolderOpenIcon } from "lucide-react";
import { Field, FieldLabel } from "../ui/field";
import { Controller, useFormContext } from "react-hook-form";
import { Category, PostFormValues } from "@/types";

function CategoryCard({ categories }: { categories: Category[] }) {
  const {
    control,
    formState: { errors },
  } = useFormContext<PostFormValues>();
  return (
    <Card className="border border-border/70 shadow-sm">
      {/* header */}
      <CardHeader className="flex flex-row items-center gap-3 border-b border-border/70 px-6 py-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <FolderOpenIcon className="size-5" />
        </div>

        <div className="space-y-1">
          <CardTitle className="text-base font-semibold">Category</CardTitle>

          <CardDescription>Choose post category.</CardDescription>
        </div>
      </CardHeader>

      {/* content */}
      <CardContent className="space-y-6 p-6">
        <Field className="w-full text-start">
          <FieldLabel htmlFor="categoryId" className="text-base">
            Select Category
            <b className="text-destructive">*</b>
          </FieldLabel>
          <Controller
            name="categoryId"
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <select
                required
                id={"category"}
                onChange={onChange}
                onBlur={onBlur}
                value={value}
                className={
                  "h-full w-full text-base! font-mono border border-border p-2"
                }
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.categoryId?.message && (
            <p className="text-sm text-destructive">
              {errors.categoryId.message}
            </p>
          )}
        </Field>
      </CardContent>
    </Card>
  );
}

export default CategoryCard;
