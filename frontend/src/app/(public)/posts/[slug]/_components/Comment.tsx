import Image from "next/image";
import Link from "next/link";
import React from "react";

function Comment() {
  return (
    <li className="flex justify-start items-start w-full gap-8">
      {/* comment-meta */}
      <div>
        <Image
          src={"/"}
          className="rounded-full size-12 border"
          width={64}
          height={64}
          alt="avatar"
        />
      </div>
      <div>
        <h4 className="text-xl text-foreground font-heading">Mr Robot</h4>
        <div className="text-sm text-muted-foreground font-mono">
          October 29, 2026 at 9:18pm
        </div>
        <p className="leading-8 text-accent-foreground font-mono my-4 text-lg">
          Lovely write-up. The packing list alone is worth bookmarking, and I
          would never have thought of a dry bag for the train.
        </p>
        <p className="mb-4">
          <Link
            href={"/#respond"}
            className="py-1.5 px-2.5 uppercase text-sm text-foreground bg-accent rounded-sm font-mono"
          >
            Reply
          </Link>
        </p>
      </div>
    </li>
  );
}

export default Comment;
