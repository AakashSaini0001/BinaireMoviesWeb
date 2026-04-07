import { memo } from "react";

function MovieCard({ item, priority = false }) {
  return (
    <article className="group card-glow overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
      <div className="relative overflow-hidden">
        <img
          src={item.poster}
          alt={item.title}
          loading={priority ? "eager" : "lazy"}
          className="h-[340px] w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/70">
          <span className="rounded-full bg-black/45 px-3 py-2 backdrop-blur">
            {item.type}
          </span>

          {item.year ? (
            <span className="rounded-full bg-black/45 px-3 py-2 backdrop-blur">
              {item.year}
            </span>
          ) : null}
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="line-clamp-2 text-lg font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-1 text-sm text-white/45">
              {item.isVideoGame ? "Video game adaptation" : "Catalog pick"}
            </p>
          </div>

          {item.rating ? (
            <div className="rounded-2xl bg-red-500/15 px-3 py-2 text-sm font-medium text-red-200">
              {item.rating.toFixed(1)}
            </div>
          ) : null}
        </div>

        <p className="line-clamp-3 text-sm leading-6 text-white/65">
          {item.synopsis}
        </p>

        <div className="flex flex-wrap gap-2">
          {item.genres.slice(0, 3).map((genre) => (
            <span
              key={`${item.id}-${genre}`}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default memo(MovieCard);
