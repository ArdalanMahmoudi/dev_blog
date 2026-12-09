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
import {  useFormContext } from "react-hook-form";
import { Button } from "../ui/button";

function PostDetails() {
  const {
    register,
    formState: { errors, isSubmitting },
  } = useFormContext();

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

      {/* content */}

      <CardContent className="space-y-6 p-6">
        {/* title */}
        <InputInlineStart
          element="input"
          label="Post Title"
          required
          id="title"
          placeholder="Enter your post title..."
          {...register("title")}
        />
        {/* slug */}
        <InputInlineStart
          element="input"
          label="Slug"
          id="slug"
          placeholder="your-post-slug"
          caption="This will be used in your post URL."
          {...register("slug")}
        />
        {/* excerpt */}
        <InputInlineStart
          element="textarea"
          label="Excerpt"
          id="excerpt"
          placeholder="Write a short description of your post..."
          caption="A short summary that describes your article."
          {...register("excerpt")}
        />
        <Button variant={"outline"}>Save Draft</Button>
        <Button type="submit" disabled={isSubmitting} variant={"default"}>
          {isSubmitting ? "Publishing..." : "Published"}
        </Button>
      </CardContent>
    </Card>
  );
}

export default PostDetails;
