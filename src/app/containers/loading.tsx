function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-3 w-16 rounded bg-gray-200" />
        <div className="h-5 w-20 rounded-full bg-gray-200" />
      </div>
      <div className="mt-3 h-4 w-3/4 rounded bg-gray-200" />
    </div>
  );
}

export default function ContainersLoading() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mb-8 h-8 w-48 rounded bg-gray-200" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </main>
  );
}
