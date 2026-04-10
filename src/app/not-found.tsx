import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <p className="m-0 text-sm font-medium uppercase tracking-[0.16em] text-black/45">404 Error</p>
          <h1 className="m-0 mt-3 text-4xl font-extrabold tracking-tight text-black sm:text-5xl">
            Page not found
          </h1>
          <p className="m-0 mt-4 text-base leading-relaxed text-black/60 sm:text-lg">
            The page you are looking for does not exist or may have been moved.
          </p>
          <div className="mt-8">
            <Link href="/" className="btn btn-primary px-6">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
