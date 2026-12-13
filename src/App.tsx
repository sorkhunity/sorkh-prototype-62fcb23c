export default function App() {
  // Neutral loading skeleton — the real app replaces this on the first build.
  return (
    <main className="min-h-screen bg-neutral-950 p-8" dir="rtl">
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <p className="text-center text-sm text-neutral-400">
          در حال ساخت اولین صفحه اپ شما…
        </p>
        <div className="space-y-4 animate-pulse">
          <div className="h-8 w-1/3 rounded-lg bg-neutral-800" />
          <div className="h-4 w-2/3 rounded bg-neutral-900" />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="h-28 rounded-xl bg-neutral-900" />
            <div className="h-28 rounded-xl bg-neutral-900" />
            <div className="h-28 rounded-xl bg-neutral-900" />
          </div>
          <div className="h-40 rounded-xl bg-neutral-900" />
        </div>
      </div>
    </main>
  );
}
