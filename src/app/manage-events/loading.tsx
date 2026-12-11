export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-16">
      <div className="mx-auto max-w-2xl space-y-3">
        <div className="skeleton mx-auto h-4 w-24" />
        <div className="skeleton mx-auto h-10 w-72" />
      </div>
      <div className="mt-12 space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="skeleton h-36 w-full rounded-2xl" />
        ))}
      </div>
    </main>
  );
}