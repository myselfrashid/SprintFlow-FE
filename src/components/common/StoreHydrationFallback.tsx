const StoreHydrationFallback = () => (
  <div
    role="status"
    aria-label="Loading saved workspace"
    className="flex min-h-dvh w-full items-center justify-center bg-background p-6"
  >
    <div className="w-full max-w-md animate-pulse space-y-4">
      <div className="mx-auto h-10 w-40 rounded bg-surface-muted" />
      <div className="h-24 rounded-xl border border-border bg-surface" />
      <span className="sr-only">Loading saved workspace...</span>
    </div>
  </div>
);

export default StoreHydrationFallback;
