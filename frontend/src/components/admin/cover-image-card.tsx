"use client";
import React from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { ImageIcon, Loader2Icon } from "lucide-react";
import { useFormContext } from "react-hook-form";
import Image from "next/image";
import { Button } from "../ui/button";
import ConfirmDialog from "../common/ConfirmDialog";
import { UpdatePostValues } from "@/types";

function CoverImageCard({url}:{url?:string}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const {
    setValue,
    formState: { errors },
  } = useFormContext<UpdatePostValues>();
  const [preview, setPreview] = React.useState<string | null>(url ?? null);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const urlImage = URL.createObjectURL(file);
    setValue("coverImage", file, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
    setPreview(urlImage);
    setIsLoading(true);
  };

  const handleRemoveFile = () => {
    setValue("coverImage", null);
    setPreview(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleChangeImage = () => {
    if (!inputRef.current) return;
    inputRef.current.value = "";
    inputRef.current.click();
  };

  React.useEffect(() => {
    if (!preview) return;

    return () => {
      URL.revokeObjectURL(preview);
    };
  }, [preview]);

  return (
    <Card className="border border-border/70 shadow-sm">
      {/* header */}
      <CardHeader className="flex flex-row items-center gap-3 border-b border-border/70 px-6 py-5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <ImageIcon className="size-5" />
        </div>

        <div className="space-y-1">
          <CardTitle className="text-base font-semibold">Cover Image</CardTitle>

          <CardDescription>Choose a cover image for your post.</CardDescription>
        </div>
      </CardHeader>
      {/* content */}
      <div className="space-y-6 p-6">
        <input
          ref={inputRef}
          type="file"
          id="coverImage"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        {preview ? (
          <div className="flex justify-center flex-col gap-4">
            <Image
              width={400}
              height={200}
              src={preview}
              alt="Cover Preview"
              onLoad={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
              className="max-h-60 rounded-lg object-cover"
            />
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-background/70">
                <Loader2Icon className="size-6 animate-spin text-muted-foreground" />
              </div>
            )}
            <p className="text-sm text-muted-foreground text-center">
              Upload a cover image for your post. This image will be displayed
              at the top of your article.
            </p>
            <div className="w-full flex items-center justify-center gap-1">
              <ConfirmDialog
                title="Remove Cover Image?"
                description="Are you sure you want to remove this image? This action cannot be undone."
                confirmText="Remove Image"
                cancelText="Keep Image"
                onConfirm={handleRemoveFile}
              >
                <Button
                  className={"w-full"}
                  type="button"
                  variant="destructive"
                >
                  Remove
                </Button>
              </ConfirmDialog>
              <Button
                className={"flex-1"}
                onClick={handleChangeImage}
                type="button"
                variant={"outline"}
              >
                Change
              </Button>
            </div>
          </div>
        ) : (
          <>
            <label
              htmlFor="coverImage"
              className="flex flex-col items-center justify-center gap-2 rounded-lg border border-border/70 p-6"
            >
              <ImageIcon className="size-10 text-muted-foreground" />
              <p className="text-sm text-muted-foreground text-center">
                Drag and drop an image here, or click to select a file.
              </p>
            </label>

            <div className="text-sm text-muted-foreground text-center">
              <p>Recommended image size: 1200x628 pixels</p>
              <p>Supported formats: JPG, PNG, GIF</p>
            </div>
            <div className="flex justify-center">
              <button
                onClick={() => inputRef.current?.click()}
                type="button"
                className="rounded bg-primary px-4 py-2 text-white hover:bg-primary/80"
              >
                Upload Image
              </button>
            </div>
          </>
        )}
        {errors.coverImage && (
          <p className="text-sm text-center text-destructive">
            {errors.coverImage.message}
          </p>
        )}
      </div>
    </Card>
  );
}

export default CoverImageCard;
