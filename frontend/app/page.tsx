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

interface ArticlesResponse {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results?: Article[];
}

interface CMSPlugin {
  id: number;
  parent_plugin_type: string | null;
  plugin_type: string;
  body: string;
  json?: unknown;
  rte?: string;
}

interface CMSResponse {
  slot: string;
  label: string;
  language: string;
  content: CMSPlugin[];
  details?: string;
  html?: string;
}

/* =========================================================
   API CONFIGURATION
========================================================= */

function getApiBaseUrl() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  return apiUrl.replace(/\/$/, "");
}

/* =========================================================
   GET ARTICLES
========================================================= */

async function getArticles(): Promise<Article[]> {
  const baseUrl = getApiBaseUrl();

  const response = await fetch(`${baseUrl}/articles/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch articles: ${response.status} ${response.statusText}`
    );
  }

  const data: Article[] | ArticlesResponse = await response.json();

  /*
   * Django REST Framework may return either:
   *
   * [
   *   {...},
   *   {...}
   * ]
   *
   * or:
   *
   * {
   *   "count": 10,
   *   "results": [...]
   * }
   */

  if (Array.isArray(data)) {
    return data;
  }

  return data.results ?? [];
}

/* =========================================================
   GET DJANGO CMS CONTENT
========================================================= */

async function getCMSContent(): Promise<CMSResponse | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    console.error("NEXT_PUBLIC_API_URL is not configured");
    return null;
  }

  // Make sure the URL ends with /api
  const apiRoot = apiUrl.replace(/\/$/, "").endsWith("/api")
    ? apiUrl.replace(/\/$/, "")
    : `${apiUrl.replace(/\/$/, "")}/api`;

  // This is the verified working Django CMS endpoint:
  // /api/en-us/placeholders/9/2/content/
  const endpoint = `${apiRoot}/en-us/placeholders/9/2/content/`;

  try {
    const response = await fetch(endpoint, {
      cache: "no-store",
    });

    if (!response.ok) {
      // Don't crash the homepage if CMS is unavailable.
      console.warn(
        `CMS content unavailable: ${response.status} ${response.statusText}`
      );

      return null;
    }

    const data: CMSResponse = await response.json();

    return data;
  } catch (error) {
    console.warn("CMS request failed:", error);

    return null;
  }
}
/* =========================================================
   EXTRACT TEXT FROM CMS HTML
========================================================= */

function extractCMSHero(content: CMSResponse | null) {
  const fallback = {
    title: "MAGMAX Digital Engineering",
    description:
      "Building modern applications with powerful frontend and backend technologies.",
  };

  if (!content || !content.content || content.content.length === 0) {
    return fallback;
  }

  const textPlugin = content.content.find(
    (plugin) => plugin.plugin_type === "TextPlugin"
  );

  if (!textPlugin || !textPlugin.body) {
    return fallback;
  }

  const body = textPlugin.body;

  /*
   * Extract <h1>...</h1>
   */
  const headingMatch = body.match(/<h1[^>]*>(.*?)<\/h1>/i);

  /*
   * Extract first <p>...</p>
   */
  const paragraphMatch = body.match(/<p[^>]*>(.*?)<\/p>/i);

  const title = headingMatch
    ? headingMatch[1].replace(/<[^>]+>/g, "").trim()
    : fallback.title;

  const description = paragraphMatch
    ? paragraphMatch[1].replace(/<[^>]+>/g, "").trim()
    : fallback.description;

  return {
    title: title || fallback.title,
    description: description || fallback.description,
  };
}

/* =========================================================
   HOME PAGE
========================================================= */

export default async function Home() {
  let articles: Article[] = [];
  let cmsContent: CMSResponse | null = null;

  try {
    articles = await getArticles();
  } catch (error) {
    console.error("Error loading articles:", error);
  }

  try {
    cmsContent = await getCMSContent();
  } catch (error) {
    console.error("Error loading CMS content:", error);
  }

  const hero = extractCMSHero(cmsContent);

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a
            href="/"
            className="text-2xl font-bold tracking-tight text-slate-900"
          >
            MAGMAX
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium">

            <a
              href="/"
              className="text-slate-900 transition hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="/articles"
              className="text-slate-600 transition hover:text-blue-600"
            >
              Articles
            </a>

          </nav>

        </div>
      </header>

      {/* =====================================================
          HERO
          CONTENT COMES FROM DJANGO CMS
      ===================================================== */}

      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blue-400">
            MAGMAX
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {hero.description}
          </p>

          <a
            href="/articles"
            className="mt-8 inline-block rounded-full bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Explore Articles
          </a>

        </div>
      </section>

      {/* =====================================================
          ARTICLES
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-10">

          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Latest Content
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Latest Articles
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Discover our latest articles and insights from the world of
            technology and web development.
          </p>

        </div>

        {articles.length === 0 ? (

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">

            <p className="text-slate-600">
              No published articles available.
            </p>

          </div>

        ) : (

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {articles.map((article) => (

              <article
                key={article.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Image */}

                <div className="flex h-48 items-center justify-center bg-slate-100">

                  {article.image ? (

                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />

                  ) : (

                    <span className="text-sm font-medium text-slate-400">
                      MAGMAX
                    </span>

                  )}

                </div>

                {/* Content */}

                <div className="p-6">

                  {article.category && (

                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      {article.category.name}
                    </span>

                  )}

                  <h3 className="mt-2 text-xl font-bold leading-7">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between text-xs text-slate-500">

                    <span>
                      {article.author}
                    </span>

                    {article.published_date && (

                      <span>
                        {new Date(
                          article.published_date
                        ).toLocaleDateString()}
                      </span>

                    )}

                  </div>

                  <a
                    href={`/articles/${article.slug}`}
                    className="mt-5 inline-block text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Read article →
                  </a>

                </div>

              </article>

            ))}

          </div>

        )}

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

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