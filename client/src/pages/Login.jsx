import { Navigate, useNavigate } from "react-router-dom";
import { isAuthenticated, signInAsGuest } from "../services/session";

export default function Login() {
  const navigate = useNavigate();

  if (isAuthenticated()) {
    return <Navigate to="/browse/home" replace />;
  }

  function handleGuestEntry() {
    signInAsGuest();
    navigate("/browse/home");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(229,9,20,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_30%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-16">
        <section className="grid w-full gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="fade-up max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.45em] text-red-500">
              Javascript Assessment
            </p>
            <h1 className="max-w-xl text-5xl font-semibold leading-tight text-white md:text-7xl">
              A Netflix-style desktop storefront built for fast media browsing.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
              Guest mode unlocks the full Stage 1 experience: top show hero,
              10k+ lazy-loaded titles, category tabs, debounced search, and
              animated browsing flows.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 text-sm text-white/70">
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
                10k+ catalog items
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
                Lazy loading
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3">
                Search by ID, title, year
              </div>
            </div>
          </div>

          <div className="fade-up rounded-[32px] border border-white/10 bg-white/6 p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                  Sign In
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-white">
                  Welcome back
                </h2>
              </div>
              <div className="rounded-full bg-red-500/15 px-3 py-2 text-xs uppercase tracking-[0.3em] text-red-100">
                Stage 1
              </div>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm text-white/55">Email</span>
                <input
                  type="email"
                  placeholder="guest@binaire.app"
                  className="w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-4 text-white outline-none transition placeholder:text-white/25 focus:border-red-500/60"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/55">Password</span>
                <input
                  type="password"
                  placeholder="Enter password"
                  className="w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-4 text-white outline-none transition placeholder:text-white/25 focus:border-red-500/60"
                />
              </label>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={handleGuestEntry}
                className="w-full rounded-2xl bg-red-600 px-5 py-4 text-base font-semibold text-white transition hover:bg-red-500"
              >
                Sign In As Guest
              </button>

              <button
                type="button"
                onClick={handleGuestEntry}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base font-semibold text-white/70 transition hover:border-white/25 hover:text-white"
              >
                Continue To Storefront
              </button>
            </div>

            <p className="mt-6 text-sm leading-6 text-white/40">
              Firebase sign-up and profile/watchlist flows belong to Stage 2, so
              this build focuses on the guest entry path required to complete
              Stage 1 first.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
