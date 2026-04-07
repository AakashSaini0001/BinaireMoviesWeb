import { NavLink, useNavigate } from "react-router-dom";
import { NAV_ITEMS } from "../constants/navigation";
import { signOut } from "../services/session";

export default function Navbar() {
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-red-500">
              Binaire
            </p>
            <p className="text-lg font-semibold text-white">ShortForm</p>
          </div>

          <nav className="hidden items-center gap-2 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.key}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm transition ${
                    isActive
                      ? "bg-white text-black"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-red-500 bg-red-500 text-white"
                  : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
              }`
            }
          >
            Search
          </NavLink>

          <span className="hidden rounded-full bg-white/10 px-3 py-2 text-xs uppercase tracking-[0.3em] text-white/50 md:inline-flex">
            Guest
          </span>

          <button
            type="button"
            onClick={handleSignOut}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition hover:border-white/30 hover:text-white"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="scrollbar-hide flex gap-2 overflow-x-auto px-6 pb-4 lg:hidden">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.key}
            to={item.path}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-full px-4 py-2 text-sm transition ${
                isActive
                  ? "bg-white text-black"
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
