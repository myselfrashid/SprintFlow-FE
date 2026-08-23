const SettingsPage = () => (
  <div className="mx-auto w-full max-w-4xl">
    <p className="text-sm font-medium text-primary">Workspace</p>
    <h1 className="mt-1 font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">Settings</h1>
    <p className="mt-1 text-sm text-text-subtle">Manage local SprintFlow preferences.</p>

    <section className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6">
      <h2 className="font-dm-sans text-base font-semibold text-text-primary">Local workspace</h2>
      <p className="mt-2 text-sm leading-6 text-text-subtle">
        Projects and issues are stored only in this browser. Account, notification, and team settings are intentionally outside the frontend-only MVP.
      </p>
    </section>
  </div>
);

export default SettingsPage;
