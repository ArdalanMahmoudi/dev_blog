import { UpdatePostValues } from "@/types";
import ReactMarkdown from "react-markdown";
import React from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { InputInlineStart } from "../common/InputGroup";

function ContentField() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<UpdatePostValues>();
  const content = useWatch({ control, name: "content" });
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <InputInlineStart
        element="textarea"
        {...register("content")}
        label="Content"
        id="content"
        placeholder="Write a content of your post..."
        error={errors.excerpt?.message}
        caption="A short summary that content your article."
      />
      <div className="prose h-96 overflow-auto">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}

export default ContentField;
