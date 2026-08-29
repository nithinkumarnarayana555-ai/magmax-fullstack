export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header skeleton */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="h-8 w-32 animate-pulse rounded bg-slate-200" />

          <div className="flex gap-6">
            <div className="h-5 w-12 animate-pulse rounded bg-slate-200" />
            <div className="h-5 w-16 animate-pulse rounded bg-slate-200" />
          </div>

        </div>
      </header>

      {/* Article header skeleton */}
      <section className="bg-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-20">

          <div className="h-4 w-28 animate-pulse rounded bg-slate-700" />

          <div className="mt-6 h-12 w-full animate-pulse rounded bg-slate-700" />

          <div className="mt-4 h-12 w-3/4 animate-pulse rounded bg-slate-700" />

          <div className="mt-8 h-5 w-48 animate-pulse rounded bg-slate-700" />

        </div>
      </section>

      {/* Article body skeleton */}
      <section className="mx-auto max-w-3xl px-6 py-16">

        <div className="space-y-5">

          <div className="h-5 w-full animate-pulse rounded bg-slate-200" />

          <div className="h-5 w-full animate-pulse rounded bg-slate-200" />

          <div className="h-5 w-5/6 animate-pulse rounded bg-slate-200" />

          <div className="h-5 w-full animate-pulse rounded bg-slate-200" />

          <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />

          <div className="mt-8 h-5 w-full animate-pulse rounded bg-slate-200" />

          <div className="h-5 w-11/12 animate-pulse rounded bg-slate-200" />

        </div>

      </section>

    </main>
  );
}