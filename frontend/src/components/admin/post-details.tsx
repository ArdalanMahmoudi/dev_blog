"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText } from "lucide-react";
import { InputInlineStart } from "../common/InputGroup";
import { useFormContext } from "react-hook-form";
import { Button } from "../ui/button";
import { UpdatePostValues } from "@/types";
import ContentField from "./content-field";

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
    formState: { errors, isSubmitting },
  } = useFormContext<UpdatePostValues>();
  
  const errorList= Object.entries(errors).map(([field,message]) => ({field, message:message.message}))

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
        <div className="flex flex-col gap-4">

        <ul className="list-disc">
          {errorList.map((error) => (
            <li key={error.field} className="text-start text-destructive font-mono">{error.message}</li>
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
