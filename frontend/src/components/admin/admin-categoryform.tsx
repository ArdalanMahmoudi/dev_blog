"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { InputInlineStart } from "../common/InputGroup";
import { Button } from "../ui/button";
import { createCategory, updateCategory } from "@/lib/actions/admin";
import { toast } from "../ui/toast";
import { Category } from "@/types";

type AdminCategoryFormProps =
  | { mode: "create"; category?: never }
  | { mode: "edit"; category: Category };

function AdminCategoryForm({ category, mode }: AdminCategoryFormProps) {
  const router = useRouter();

  const [name, setName] = React.useState(category?.name ?? "");
  const [error, setError] = React.useState({ name: "" });

  const onSubmit = async (event) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
      setError({ name: "Category name must be at least 3 characters" });
      return;
    }

    setError({ name: "" });

    const result =
      mode === "create"
        ? await createCategory(trimmedName)
        : await updateCategory(category.id, trimmedName);

    if (!result.success) {
      toast.add({
        title: "Error",
        description: result.error,
        type: "error",
      });
      return;
    }

    toast.add({
      title: mode === "create" ? "Category created" : "Category updated",
      description:
        mode === "create"
          ? "Your category has been created successfully."
          : "Your category has been updated successfully.",
      type: "success",
    });

    if (mode === "create") {
      setName("");
    }
  };

  const handleCancel = () => {
    if (mode === "create") {
      setName("");
      return;
    }

    router.push("/admin/categories");
  };

  return (
    <form onSubmit={onSubmit} className="w-full">
      <InputInlineStart
        element="input"
        label="Category Name"
        id="name"
        required
        placeholder="Enter your category name..."
        value={name}
        onChange={(e) => {
          const value = e.target.value;

          if (value.trim().length >= 3) {
            setError({ name: "" });
          }

          setName(value);
        }}
        error={error.name}
      />

      <div className="flex items-center gap-2">
        <Button onClick={handleCancel} type="button" variant="outline">
          Cancel
        </Button>

        <Button type="submit" variant="default">
          {mode === "create" ? "Add" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}

export default AdminCategoryForm;