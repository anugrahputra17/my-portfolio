"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="glass-card p-xl rounded-3xl text-center max-w-md w-full relative z-10 flex flex-col items-center">
        <span className="material-symbols-outlined text-error text-display-lg mb-md">
          warning
        </span>
        <h1 className="font-display-lg text-headline-md text-on-surface mb-sm">
          Something went wrong!
        </h1>
        <p className="font-body-md text-on-surface-variant mb-lg">
          An unexpected error occurred while loading this page.
        </p>
        <button
          onClick={() => reset()}
          className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-sm active:scale-95 transition-transform hover:opacity-90"
        >
          <span className="material-symbols-outlined">refresh</span>
          Try again
        </button>
      </div>
    </div>
  );
}
