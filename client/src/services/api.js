import axios from "axios";

const MEDIA_API = axios.create({
  baseURL: "https://api.imdbapi.dev",
});

const PAGE_SIZE = 12;
const API_BATCH_SIZE = 50;
const MAX_BATCH_FETCHES = 6;

const categoryState = {
  home: { items: [], nextPageToken: null, exhausted: false },
  "tv-shows": { items: [], nextPageToken: null, exhausted: false },
  movies: { items: [], nextPageToken: null, exhausted: false },
  "video-games": { items: [], nextPageToken: null, exhausted: false },
};

const gameKeywords = [
  "mario",
  "sonic",
  "pokemon",
  "witcher",
  "warcraft",
  "fallout",
  "last of us",
  "gran turismo",
  "resident evil",
  "mortal kombat",
  "uncharted",
  "castlevania",
  "halo",
  "tomb raider",
  "minecraft",
  "arcane",
  "cyberpunk",
  "cuphead",
  "angry birds",
  "five nights",
];

function normalizeMediaItem(title) {
  return {
    id: title.id,
    title: title.primaryTitle || "Untitled",
    originalTitle: title.originalTitle || title.primaryTitle || "Untitled",
    year: title.startYear ?? null,
    type: title.type || "title",
    rating: title.rating?.aggregateRating ?? null,
    episodes: null,
    status: title.endYear ? `${title.startYear}-${title.endYear}` : "Released",
    synopsis: title.plot || "No synopsis available yet.",
    poster:
      title.primaryImage?.url ||
      "https://via.placeholder.com/500x750?text=No+Poster",
    genres: Array.isArray(title.genres) ? title.genres : [],
    isVideoGame: isVideoGameTitle(title),
  };
}

function isTvTitle(title) {
  return ["tvSeries", "tvMiniSeries", "tvMovie", "tvSpecial"].includes(
    title.type
  );
}

function isMovieTitle(title) {
  return title.type === "movie";
}

function isVideoGameTitle(title) {
  const haystack = `${title.primaryTitle || ""} ${title.originalTitle || ""} ${
    title.plot || ""
  }`.toLowerCase();

  return gameKeywords.some((keyword) => haystack.includes(keyword));
}

function matchesCategory(title, category) {
  if (category === "home") {
    return isTvTitle(title) || isMovieTitle(title);
  }

  if (category === "tv-shows") {
    return isTvTitle(title);
  }

  if (category === "movies") {
    return isMovieTitle(title);
  }

  if (category === "video-games") {
    return isVideoGameTitle(title);
  }

  return false;
}

function dedupeById(items) {
  return Array.from(new Map(items.map((item) => [item.id, item])).values());
}

async function fetchTitlesPage(nextPageToken, signal) {
  const params = { limit: API_BATCH_SIZE };

  if (nextPageToken) {
    params.nextPageToken = nextPageToken;
  }

  const { data } = await MEDIA_API.get("/titles", {
    params,
    signal,
  });

  return {
    titles: Array.isArray(data.titles) ? data.titles : [],
    nextPageToken: data.nextPageToken ?? null,
  };
}

async function ensureCategoryItems(category, page, signal) {
  const state = categoryState[category];
  const requiredItems = page * PAGE_SIZE;
  let fetchCount = 0;

  while (state.items.length < requiredItems && !state.exhausted) {
    if (fetchCount >= MAX_BATCH_FETCHES) {
      break;
    }

    const { titles, nextPageToken } = await fetchTitlesPage(
      state.nextPageToken,
      signal
    );

    const filteredTitles = titles
      .filter((title) => matchesCategory(title, category))
      .map(normalizeMediaItem);

    state.items = dedupeById([...state.items, ...filteredTitles]);
    state.nextPageToken = nextPageToken;
    state.exhausted = !nextPageToken || titles.length === 0;
    fetchCount += 1;
  }

  return state;
}

export async function fetchTopShow(signal) {
  const state = await ensureCategoryItems("tv-shows", 1, signal);
  return state.items[0] ?? null;
}

export async function fetchBrowsePage(category, page, signal) {
  const state = await ensureCategoryItems(category, page, signal);
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return {
    items: state.items.slice(start, end),
    hasMore: end < state.items.length || !state.exhausted,
    total: state.items.length,
  };
}

export async function searchMedia(query, signal) {
  const trimmedQuery = query.trim().toLowerCase();

  if (!trimmedQuery) {
    return [];
  }

  await Promise.all([
    ensureCategoryItems("home", 2, signal),
    ensureCategoryItems("video-games", 2, signal),
  ]);

  const items = dedupeById([
    ...categoryState.home.items,
    ...categoryState["video-games"].items,
  ]);

  return items
    .filter((item) => {
      const matchesId = item.id.toLowerCase().includes(trimmedQuery);
      const matchesTitle =
        item.title.toLowerCase().includes(trimmedQuery) ||
        item.originalTitle.toLowerCase().includes(trimmedQuery);
      const matchesYear =
        trimmedQuery.length === 4 && String(item.year ?? "") === trimmedQuery;

      return matchesId || matchesTitle || matchesYear;
    })
    .slice(0, 18);
}
