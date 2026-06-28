import Link from "next/link";
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="glass-card p-xl rounded-3xl text-center max-w-md w-full relative z-10 flex flex-col items-center">
        <span className="material-symbols-outlined text-primary text-display-lg mb-md">
          error
        </span>
        <h1 className="font-display-lg text-headline-md text-on-surface mb-sm">
          404 - Page Not Found
        </h1>
        <p className="font-body-md text-on-surface-variant mb-lg">
          The page or content you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link 
          href="/"
          className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-sm active:scale-95 transition-transform hover:opacity-90"
        >
          <span className="material-symbols-outlined">home</span>
          Back to Home
        </Link>
      </div>
    </div>
  );
}
