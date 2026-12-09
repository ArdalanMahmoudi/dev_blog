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
import { Category } from "@/types";

function CategoryCard({ categories }: { categories: Category[] }) {
  const { control } = useFormContext();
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
          <FieldLabel htmlFor="category" className="text-base">
            Select Category
            <b className="text-destructive">*</b>
          </FieldLabel>
          <Controller
            name="category"
            control={control}
            render={({ field: { onChange, onBlur, value } }) => (
              <select
                id={"category"}
                onChange={onChange}
                onBlur={onBlur}
                value={value}
                className={
                  "h-full w-full text-base! font-mono border border-border p-2"
                }
              >
                <option value="">all</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            )}
          />
        </Field>
      </CardContent>
    </Card>
  );
}

export default CategoryCard;
