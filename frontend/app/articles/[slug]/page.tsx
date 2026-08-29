import Link from "next/link";
import { notFound } from "next/navigation";

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  image: string | null;
  author: string;
  category: {
    id: number;
    name: string;
    slug: string;
  } | null;
  published_date: string | null;
  is_published: boolean;
}

interface PaginatedArticles {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}

async function getArticle(slug: string): Promise<Article | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("API URL is not configured");
  }

  const baseUrl = apiUrl.replace(/\/$/, "");

  /*
   * We fetch the articles list and find the article by slug.
   * This works with the existing /api/articles/ endpoint,
   * which we already know is returning HTTP 200.
   */
  const response = await fetch(`${baseUrl}/articles/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch articles: ${response.status} ${response.statusText}`
    );
  }

  const data: PaginatedArticles = await response.json();

  const article = data.results.find(
    (item) => item.slug === slug
  );

  return article ?? null;
}

function formatDate(date: string | null) {
  if (!date) {
    return "";
  }

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            MAGMAX
          </Link>

          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link
              href="/"
              className="text-slate-900 hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              href="/articles"
              className="text-slate-600 hover:text-blue-600"
            >
              Articles
            </Link>
          </nav>
        </div>
      </header>

      {/* Article Hero */}
      <section className="bg-slate-900">
        <div className="mx-auto max-w-5xl px-6 py-24">

          {article.category && (
            <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-blue-400">
              {article.category.name}
            </p>
          )}

          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              {article.excerpt}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span>By {article.author}</span>

            {article.published_date && (
              <>
                <span>•</span>
                <span>{formatDate(article.published_date)}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="mx-auto max-w-4xl px-6 py-16">

        {/* Article Image */}
        {article.image && (
          <div className="mb-12 overflow-hidden rounded-2xl">
            <img
              src={article.image}
              alt={article.title}
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        {/* Body */}
        <div
          className="
            prose
            prose-lg
            max-w-none
            prose-headings:text-slate-900
            prose-p:text-slate-700
            prose-a:text-blue-600
            prose-strong:text-slate-900
            prose-img:rounded-xl
          "
          dangerouslySetInnerHTML={{
            __html: article.body || "",
          }}
        />

        {/* Back to Articles */}
        <div className="mt-16 border-t border-slate-200 pt-8">
          <Link
            href="/articles"
            className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-800"
          >
            ← Back to Articles
          </Link>
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-10 text-center">
          <p className="text-lg font-bold text-white">
            MAGMAX
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Modern technology and web development insights.
          </p>

          <p className="mt-6 text-xs text-slate-500">
            © {new Date().getFullYear()} Magmax. All rights reserved.
          </p>
        </div>
      </footer>

    </main>
  );
}