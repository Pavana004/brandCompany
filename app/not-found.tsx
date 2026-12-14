import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section flex min-h-[80svh] flex-col items-start justify-center">
      <div className="container-x">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-8 text-[clamp(3rem,10vw,9rem)]">
          THIS FRAME
          <br />
          <span className="text-gold">IS EMPTY.</span>
        </h1>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-gold px-7 py-4 font-display text-[0.76rem] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-white"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
