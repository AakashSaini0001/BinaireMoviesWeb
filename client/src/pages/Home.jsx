import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import { CATEGORY_TITLES } from "../constants/navigation";
import { fetchBrowsePage, fetchTopShow } from "../services/api";

const VALID_CATEGORIES = new Set([
  "home",
  "tv-shows",
  "movies",
  "video-games",
]);

export default function Home() {
  const { category = "home" } = useParams();
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [topShow, setTopShow] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const loadMoreRef = useRef(null);

  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    setError("");
  }, [category]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      setIsLoading(true);
      setError("");

      try {
        const data = await fetchBrowsePage(category, page, controller.signal);

        setItems((prev) => {
          if (page === 1) {
            return data.items;
          }

          const knownIds = new Set(prev.map((item) => item.id));
          const freshItems = data.items.filter((item) => !knownIds.has(item.id));

          return [...prev, ...freshItems];
        });
        setHasMore(data.hasMore);
        setTotalCount(data.total);
      } catch (loadError) {
        if (loadError.name !== "CanceledError" && loadError.name !== "AbortError") {
          setError("We couldn't load the catalog right now.");
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadCatalog();

    return () => controller.abort();
  }, [category, page]);

  useEffect(() => {
    if (category !== "home") {
      setTopShow(null);
      return undefined;
    }

    const controller = new AbortController();

    async function loadTopShow() {
      try {
        const featured = await fetchTopShow(controller.signal);
        setTopShow(featured);
      } catch (loadError) {
        if (loadError.name !== "CanceledError" && loadError.name !== "AbortError") {
          setTopShow(null);
        }
      }
    }

    loadTopShow();

    return () => controller.abort();
  }, [category]);

  useEffect(() => {
    if (!loadMoreRef.current || !hasMore || isLoading) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "420px 0px" }
    );

    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  if (!VALID_CATEGORIES.has(category)) {
    return <Navigate to="/browse/home" replace />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <main className="page-shell mx-auto max-w-7xl px-6 pb-16">
        {category === "home" && topShow ? (
          <section className="hero-panel mt-8 overflow-hidden rounded-[36px] border border-white/10">
            <div className="grid gap-10 px-8 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
              <div className="relative z-10 max-w-2xl">
                <p className="text-xs uppercase tracking-[0.45em] text-red-400">
                  Today&apos;s Top Show
                </p>
                <h1 className="mt-5 max-w-xl text-4xl font-semibold leading-tight text-white md:text-6xl">
                  {topShow.title}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                  {topShow.synopsis}
                </p>

                <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/65">
                  <span className="rounded-full border border-white/10 bg-black/25 px-4 py-2">
                    {topShow.type}
                  </span>
                  {topShow.year ? (
                    <span className="rounded-full border border-white/10 bg-black/25 px-4 py-2">
                      {topShow.year}
                    </span>
                  ) : null}
                  {topShow.rating ? (
                    <span className="rounded-full border border-red-400/20 bg-red-500/12 px-4 py-2 text-red-100">
                      Rating {topShow.rating.toFixed(1)}
                    </span>
                  ) : null}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/search"
                    className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-red-500 hover:text-white"
                  >
                    Search Catalog
                  </Link>
                  <Link
                    to="/browse/movies"
                    className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
                  >
                    Explore Movies
                  </Link>
                </div>
              </div>

              <div className="relative hidden lg:block">
                <div className="absolute inset-0 rounded-[30px] bg-gradient-to-tr from-red-600/20 to-transparent blur-3xl" />
                <img
                  src={topShow.poster}
                  alt={topShow.title}
                  className="relative ml-auto h-[520px] w-full max-w-md rounded-[30px] object-cover object-top shadow-2xl shadow-black/40"
                />
              </div>
            </div>
          </section>
        ) : null}

        <section className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/35">
              Storefront
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">
              {CATEGORY_TITLES[category]}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-white/55">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              {totalCount.toLocaleString()} total picks
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
              Lazy loading enabled
            </span>
          </div>
        </section>

        {error ? (
          <div className="mt-8 rounded-3xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-100">
            {error}
          </div>
        ) : null}

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <MovieCard key={item.id} item={item} priority={index < 3} />
          ))}
        </section>

        {!items.length && isLoading ? <Loader /> : null}

        {!isLoading && !items.length && !error ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/55">
            No titles were returned for this category.
          </div>
        ) : null}

        {items.length ? (
          <div ref={loadMoreRef} className="mt-6">
            {isLoading ? <Loader label="Loading more titles" /> : null}
          </div>
        ) : null}
      </main>
    </div>
  );
}
