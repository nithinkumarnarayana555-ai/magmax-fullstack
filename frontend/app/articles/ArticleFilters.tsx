"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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

interface ArticleFiltersProps {
  articles: Article[];
  totalCount: number;
  nextPage: string | null;
  previousPage: string | null;
  currentPage: string;
  currentSearch: string;
  currentCategory: string;
}

export default function ArticleFilters({
  articles,
  totalCount,
  nextPage,
  previousPage,
  currentPage,
  currentSearch,
  currentCategory,
}: ArticleFiltersProps) {
  const router = useRouter();

  const [search, setSearch] = useState(currentSearch);
  const [category, setCategory] = useState(currentCategory);

  /*
   * Update URL and let Django handle
   * search + category + pagination.
   */
  function updateFilters(
    newSearch: string,
    newCategory: string
  ) {
    const params = new URLSearchParams();

    if (newSearch.trim()) {
      params.set("search", newSearch.trim());
    }

    if (newCategory !== "all") {
      params.set("category", newCategory);
    }

    // Always start from page 1 after filtering
    params.set("page", "1");

    router.push(`/articles?${params.toString()}`);
  }

  /*
   * Get categories from the articles currently
   * returned by Django.
   */
  const categories = Array.from(
    new Map(
      articles
        .filter((article) => article.category)
        .map((article) => [
          article.category!.slug,
          article.category!,
        ])
    ).values()
  );

  const currentPageNumber = Number(currentPage);

  return (
    <div>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(event) => {
            const value = event.target.value;

            setSearch(value);

            updateFilters(value, category);
          }}
          className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Categories */}
      <div className="mb-10 flex flex-wrap gap-3">

        {/* All */}
        <button
          onClick={() => {
            setCategory("all");
            updateFilters(search, "all");
          }}
          className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
            category === "all"
              ? "bg-blue-600 text-white"
              : "border border-slate-300 bg-white text-slate-700 hover:border-blue-500"
          }`}
        >
          All
        </button>

        {/* Categories */}
        {categories.map((item) => (
          <button
            key={item.slug}
            onClick={() => {
              setCategory(item.slug);
              updateFilters(search, item.slug);
            }}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              category === item.slug
                ? "bg-blue-600 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:border-blue-500"
            }`}
          >
            {item.name}
          </button>
        ))}

      </div>

      {/* Results */}
      {articles.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">

          <h2 className="text-xl font-semibold">
            No articles found
          </h2>

          <p className="mt-2 text-slate-600">
            Try a different search term or category.
          </p>

        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {articles.map((article) => (
            <article
              key={article.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Image */}
              <div className="h-52 overflow-hidden bg-slate-100">

                {article.image ? (
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <span className="text-sm font-semibold text-slate-400">
                      MAGMAX
                    </span>
                  </div>
                )}

              </div>

              {/* Content */}
              <div className="p-6">

                {article.category && (
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {article.category.name}
                  </p>
                )}

                <h2 className="mt-2 text-xl font-bold leading-7">
                  {article.title}
                </h2>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                  {article.excerpt}
                </p>

                <div className="mt-5 text-xs text-slate-500">
                  By {article.author}

                  {article.published_date && (
                    <>
                      {" • "}
                      {new Date(
                        article.published_date
                      ).toLocaleDateString("en-GB")}
                    </>
                  )}
                </div>

                <a
                  href={`/articles/${article.slug}`}
                  className="mt-6 inline-block font-semibold text-blue-600 hover:text-blue-800"
                >
                  Read article →
                </a>

              </div>

            </article>
          ))}

        </div>
      )}

      {/* Result count */}
      <p className="mt-8 text-sm text-slate-500">
        Showing {articles.length} of {totalCount} articles
      </p>

      {/* Pagination */}
      {(previousPage || nextPage) && (
        <div className="mt-10 flex items-center justify-center gap-3">

          {/* Previous */}
          {previousPage ? (
            <a
              href={`/articles?page=${currentPageNumber - 1}${
                currentSearch
                  ? `&search=${encodeURIComponent(currentSearch)}`
                  : ""
              }${
                currentCategory !== "all"
                  ? `&category=${encodeURIComponent(currentCategory)}`
                  : ""
              }`}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
            >
              ← Previous
            </a>
          ) : (
            <span className="rounded-lg border border-slate-200 bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-400">
              ← Previous
            </span>
          )}

          {/* Current page */}
          <span className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white">
            Page {currentPageNumber}
          </span>

          {/* Next */}
          {nextPage ? (
            <a
              href={`/articles?page=${currentPageNumber + 1}${
                currentSearch
                  ? `&search=${encodeURIComponent(currentSearch)}`
                  : ""
              }${
                currentCategory !== "all"
                  ? `&category=${encodeURIComponent(currentCategory)}`
                  : ""
              }`}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Next →
            </a>
          ) : (
            <span className="rounded-lg border border-slate-200 bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-400">
              Next →
            </span>
          )}

        </div>
      )}

    </div>
  );
}