export default function Loading() {
  return (
    <main
      id="main-content"
      className="route-loading"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <p className="route-loading-label">Loading page</p>
      <div className="route-loading-skeleton" aria-hidden="true">
        <span className="route-loading-line route-loading-line-heading" />
        <span className="route-loading-line route-loading-line-copy" />
        <span className="route-loading-line route-loading-line-short" />
      </div>
    </main>
  );
}
