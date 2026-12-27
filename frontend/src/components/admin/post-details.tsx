"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText, PlusIcon, X } from "lucide-react";
import { InputInlineStart } from "../common/InputGroup";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "../ui/button";
import { UpdatePostValues } from "@/types";
import ContentField from "./content-field";
import { Badge } from "../ui/badge";
import { Kbd } from "../ui/kbd";

function PostDetails({
  onSubmit,
  mode,
}: {
  onSubmit: (data: UpdatePostValues, published: boolean) => Promise<void>;
  mode: "create" | "edit";
}) {
  const {
    register,
    handleSubmit,
    getValues,
    resetField,
    formState: { errors, isSubmitting },
  } = useFormContext<UpdatePostValues>();

  const { fields, append, remove } = useFieldArray({ name: "tags" });

  const errorList = Object.entries(errors).map(([field, message]) => ({
    field,
    message: message.message,
  })); // obj {"title", {message...}} -> array

  const handleAddTag = () => {
    const name = getValues("tagsInput").trim();
    if (!name) return;
    const isDuplicateTag = getValues("tags").some(
      (t) => t.name?.toLowerCase() === name.toLowerCase(),
    );
    if (isDuplicateTag) {
      resetField("tagsInput");
      return;
    }
    append({ name });
    resetField("tagsInput");
  };

  return (
    <Card className="border-border/70 shadow-sm">
      {/* header */}
      <CardHeader className="flex flex-row items-center gap-3 border-b border-border/70 px-6 py-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <FileText className="size-5" />
        </div>

        <div className="space-y-1">
          <CardTitle className="text-base font-semibold">
            Post Details
          </CardTitle>

          <CardDescription>
            Add the basic information about your post.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-6">
        {/* title */}
        <InputInlineStart
          element="input"
          label="Post Title"
          id="title"
          placeholder="Enter your post title..."
          error={errors.title?.message}
          {...register("title")}
        />
        {/* slug */}
        {mode === "edit" && (
          <InputInlineStart
            element="input"
            label="Slug"
            id="slug"
            placeholder="your-post-slug"
            error={errors.slug?.message}
            caption="This will be used in your post URL."
            {...register("slug")}
          />
        )}

        {/* excerpt */}
        <InputInlineStart
          element="textarea"
          label="Excerpt"
          id="excerpt"
          placeholder="Write a short description of your post..."
          error={errors.excerpt?.message}
          caption="A short summary that describes your article."
          {...register("excerpt")}
        />
        {/* content */}
        <ContentField />
        {/* input-tag */}
        <div className="flex items-center gap-2">
          <InputInlineStart
            element="input"
            label="Tags"
            placeholder="Enter a tag..."
            {...register("tagsInput")}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleAddTag();
              }
            }}
            icon={<Kbd> ↵ Enter</Kbd>}
            error={errors.tags?.message}
          />

          <Button
            type="button"
            variant="default"
            className="flex min-h-10.5 items-center gap-2"
            onClick={handleAddTag}
          >
            <PlusIcon className="size-4" />
            Add
          </Button>
        </div>
        {/* tags */}
        <div className="flex flex-wrap items-center gap-3">
          {fields.length === 0 ? (
            <p>No tags added yet.</p>
          ) : (
            <div className="flex flex-col gap-3">
              <h3>Select Tags ({fields.length})</h3>
              <div
                className="
              flex flex-wrap gap-2"
              >
                {fields.map((field, index) => (
                  <Badge
                    key={field.id}
                    variant={"secondary"}
                    className="p-3! text-sm font-mono rounded-sm"
                  >
                    <span>{field.name}</span>

                    <button
                      type="button"
                      className="size-4 cursor-pointer"
                      onClick={() => remove(index)}
                    >
                      <X className="size-3.5" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {/* error-list */}
          <ul className="list-disc">
            {errorList.map((error) => (
              <li
                key={error.field}
                className="text-start text-destructive font-mono"
              >
                {error.message}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleSubmit((data) => onSubmit(data, false))}
              type="button"
              disabled={isSubmitting}
              variant={"outline"}
            >
              {mode === "create"
                ? isSubmitting
                  ? "Save as Draft"
                  : "Save Draft"
                : isSubmitting
                  ? "Save as Changes"
                  : "Save Changes"}
            </Button>
            <Button
              onClick={handleSubmit((data) => onSubmit(data, true))}
              type="button"
              disabled={isSubmitting}
              variant={"default"}
            >
              {mode === "create"
                ? isSubmitting
                  ? "Publishing..."
                  : "Publish"
                : isSubmitting
                  ? "Updating..."
                  : "Update"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default PostDetails;
