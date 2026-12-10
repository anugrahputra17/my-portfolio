export default function BlogPostLoading() {
  return (
    <div
      className="mx-auto max-w-3xl px-4 py-32 sm:px-6 lg:px-8"
      aria-busy="true"
    >
      <div className="mb-8 h-4 w-36 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />

      <div className="glass-card rounded-2xl p-8">
        <div className="mb-6 flex gap-2">
          <div className="h-5 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
          <div className="h-5 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
        </div>

        <div className="mb-3 h-9 w-3/4 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
        <div className="mb-6 h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
        <div className="mb-10 h-3 w-28 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />

        <div className="space-y-3">
          {[100, 96, 92, 100, 78].map((width, index) => (
            <div
              key={index}
              className="h-4 animate-pulse rounded bg-gray-200 dark:bg-gray-800"
              style={{ width: `${width}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
