import Link from "next/link";
export default function NotFound() {
  return (
    <main className="container not-found">
      <div>
        <span className="eyebrow">Page not found</span>
        <h1>404</h1>
        <p>This page may have moved, or the address may be mistyped.</p>
        <Link className="button" href="/">
          Back to home ?
        </Link>
      </div>
    </main>
  );
}
