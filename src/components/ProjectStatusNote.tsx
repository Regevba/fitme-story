// Site-wide status line. Many case studies say "shipped" for work that was merged
// into the codebase; this note defines the word once instead of rewriting them.
export function ProjectStatusNote() {
  return (
    <aside
      aria-label="Project status"
      className="border-b border-[var(--color-neutral-200)] dark:border-[var(--color-neutral-700)] bg-[var(--color-neutral-100)] dark:bg-[var(--color-neutral-800)] px-4 sm:px-6 lg:px-10 xl:px-14 py-3"
    >
      <p className="font-sans text-sm text-center text-[var(--color-neutral-700)] dark:text-[var(--color-neutral-300)]">
        <strong>Closed learning project, February–October 2026.</strong> The FitMe app was never
        released and has no users. On this site, &ldquo;shipped&rdquo; means finished and merged into
        the code.
      </p>
    </aside>
  );
}
