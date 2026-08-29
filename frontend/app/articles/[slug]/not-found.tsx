export default function ArticleNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="text-center">

        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          MAGMAX
        </p>

        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          Article Not Found
        </h1>

        <p className="mt-4 text-slate-600">
          Sorry, we couldn't find the article you're looking for.
        </p>

        <a
          href="/articles"
          className="mt-8 inline-block rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
        >
          ← Back to Articles
        </a>

      </div>
    </main>
  );
}