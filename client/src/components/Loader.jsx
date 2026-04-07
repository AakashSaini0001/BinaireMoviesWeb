export default function Loader({ label = "Loading catalog" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-white/60">
      <div className="h-11 w-11 animate-spin rounded-full border-4 border-white/10 border-t-red-500" />
      <p className="text-sm uppercase tracking-[0.35em]">{label}</p>
    </div>
  );
}
