export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-16">
      <h1 className="font-display text-4xl font-bold text-primary">Shohay</h1>
      <p className="max-w-xl text-base-content/70">
        Theme preview. If this sits on a warm cream background, with teal and
        saffron buttons below, the setup works.
      </p>

      <div className="flex flex-wrap gap-3">
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-accent">Accent</button>
        <button className="btn btn-outline">Outline</button>
      </div>

      <div className="card bg-base-200 shadow-sm">
        <div className="card-body">
          <h2 className="card-title font-display">Winter Clothes Distribution</h2>
          <p>Mirpur 10, Dhaka</p>
          <div className="card-actions">
            <span className="badge badge-primary">Donation</span>
          </div>
        </div>
      </div>
    </main>
  );
}