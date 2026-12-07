import EventCardsSkeleton from "@/components/EventCardsSkeleton";

export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-16">
      <div className="mx-auto max-w-2xl space-y-3">
        <div className="skeleton mx-auto h-4 w-24" />
        <div className="skeleton mx-auto h-10 w-72" />
        <div className="skeleton mx-auto h-4 w-96 max-w-full" />
      </div>
      <div className="mt-12">
        <EventCardsSkeleton />
      </div>
    </main>
  );
}