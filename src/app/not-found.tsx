import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-screen place-items-center text-center">
      <div>
        <p className="label mb-6">404 · Page not found</p>
        <h1 className="display h-xl">Lost the thread.</h1>
        <p className="mx-auto mt-6 max-w-[34ch] text-xl text-muted">That page doesn&apos;t exist. The good stuff is on the home page.</p>
        <Link href="/" className="btn btn-primary mt-10">
          Back home
        </Link>
      </div>
    </main>
  );
}
