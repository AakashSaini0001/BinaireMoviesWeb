import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import useDebounce from "../hooks/useDebounce";
import { searchMedia } from "../services/api";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    const controller = new AbortController();

    async function runSearch() {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setError("");
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const matches = await searchMedia(debouncedQuery, controller.signal);
        setResults(matches);
      } catch (searchError) {
        if (
          searchError.name !== "CanceledError" &&
          searchError.name !== "AbortError"
        ) {
          setError("Search is temporarily unavailable.");
        }
      } finally {
        setIsLoading(false);
      }
    }

    runSearch();

    return () => controller.abort();
  }, [debouncedQuery]);

  const suggestions = results.slice(0, 6);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <main className="page-shell mx-auto max-w-7xl px-6 pb-20">
        <section className="mt-8 rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,rgba(229,9,20,0.12),rgba(255,255,255,0.04))] p-8">
          <p className="text-xs uppercase tracking-[0.4em] text-red-400">
            Search View
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-white">
            Find by ID, title, or release year
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/65">
            Suggestions are debounced to avoid unnecessary server calls, and
            in-flight requests are cancelled when your input changes so the UI
            stays responsive.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try tt1375666, Inception, or 2010"
                className="w-full rounded-[24px] border border-white/10 bg-black/35 px-5 py-4 text-lg text-white outline-none transition placeholder:text-white/25 focus:border-red-500/60"
              />

              {suggestions.length ? (
                <div className="mt-4 rounded-[28px] border border-white/10 bg-black/35 p-4">
                  <p className="mb-3 text-xs uppercase tracking-[0.35em] text-white/35">
                    Suggestions
                  </p>
                  <div className="grid gap-3">
                    {suggestions.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setQuery(item.title)}
                        className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/5 p-3 text-left transition hover:border-white/20 hover:bg-white/8"
                      >
                        <img
                          src={item.poster}
                          alt={item.title}
                          className="h-16 w-12 rounded-xl object-cover"
                          loading="lazy"
                        />
                        <div>
                          <p className="font-medium text-white">{item.title}</p>
                          <p className="mt-1 text-sm text-white/45">
                            {item.type} {item.year ? `- ${item.year}` : ""}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="rounded-[28px] border border-white/10 bg-black/25 p-6">
              <p className="text-xs uppercase tracking-[0.35em] text-white/35">
                Search Notes
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-white/60">
                <li>Type an IMDb ID like `tt1375666` to match a specific title.</li>
                <li>Type a year like `2010` to filter the loaded IMDb catalog.</li>
                <li>Type a name to search movies and TV shows together.</li>
              </ul>
            </div>
          </div>
        </section>

        {error ? (
          <div className="mt-8 rounded-3xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-100">
            {error}
          </div>
        ) : null}

        {isLoading ? <Loader label="Searching catalog" /> : null}

        {!isLoading && debouncedQuery && !results.length && !error ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/55">
            No matching titles were found.
          </div>
        ) : null}

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((item) => (
            <MovieCard key={item.id} item={item} />
          ))}
        </section>
      </main>
    </div>
  );
}
