import ArticleFilters from "./ArticleFilters";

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

interface PageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
  }>;
}

async function getArticles(
  page: string = "1",
  search: string = "",
  category: string = "all"
): Promise<PaginatedArticles> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("API URL is not configured");
  }

  const params = new URLSearchParams();

  params.set("page", page);

  if (search) {
    params.set("search", search);
  }

  if (category && category !== "all") {
    params.set("category", category);
  }

  const response = await fetch(
    `${apiUrl}/articles/?${params.toString()}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch articles");
  }

  return response.json();
}

export default async function ArticlesPage({
  searchParams,
}: PageProps) {
  const {
    page,
    search = "",
    category = "all",
  } = await searchParams;

  const currentPage = page || "1";

  const data = await getArticles(
    currentPage,
    search,
    category
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a
            href="/"
            className="text-2xl font-bold tracking-tight"
          >
            MAGMAX
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium">

            <a
              href="/"
              className="text-slate-600 hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="/articles"
              className="text-blue-600"
            >
              Articles
            </a>

          </nav>

        </div>
      </header>

      {/* Page heading */}
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            MAGMAX
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            All Articles
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Explore our latest articles, insights, and practical guides
            about modern technology and web development.
          </p>

        </div>
      </section>

      {/* Article list */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <ArticleFilters
          articles={data.results}
          totalCount={data.count}
          nextPage={data.next}
          previousPage={data.previous}
          currentPage={currentPage}
          currentSearch={search}
          currentCategory={category}
        />

      </section>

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