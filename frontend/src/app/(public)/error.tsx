"use client"
import React from "react";

function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={() => retry}>Try again</button>
    </div>
  );
}

export default ErrorPage;
