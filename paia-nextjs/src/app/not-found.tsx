import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-32 pt-48 text-center">
      <p className="text-sm text-dim">404</p>
      <h1 className="display mt-6 text-5xl">Page not found</h1>
      <Link href="/" className="mt-10 inline-block rounded-full bg-volt px-5 py-2.5 text-sm font-semibold text-black hover:bg-white">
        Back to home
      </Link>
    </section>
  );
}
