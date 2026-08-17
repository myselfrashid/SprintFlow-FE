const Loading = () => (
  <div className="mx-auto w-full max-w-7xl animate-pulse space-y-6">
    <div className="space-y-2">
      <div className="h-4 w-28 rounded bg-surface-muted" />
      <div className="h-8 w-56 rounded bg-surface-muted" />
      <div className="h-4 w-80 max-w-full rounded bg-surface-muted" />
    </div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[0, 1, 2, 3].map((item) => <div key={item} className="h-28 rounded-xl border border-border bg-surface" />)}
    </div>
    <div className="h-80 rounded-xl border border-border bg-surface" />
  </div>
);

export default Loading;
