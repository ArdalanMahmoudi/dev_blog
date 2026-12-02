import React from "react";
import Comment from "./Comment";

function CommentList() {
  return (
    <ul className="flex flex-col gap-8">
      <Comment />
    </ul>
  );
}

export default CommentList;
