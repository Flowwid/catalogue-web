import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <p className="text-[12px] uppercase tracking-[0.25em] text-graphite mb-4">
        404 &mdash; Piece Not Found
      </p>
      <h1 className="text-[28px] sm:text-[36px] font-bold text-carbon uppercase tracking-tight mb-4">
        Edition Unavailable
      </h1>
      <p className="text-[14px] text-graphite max-w-[420px] mb-8 font-regular">
        The piece you requested is either out of catalogue rotation or the reference has changed.
      </p>
      <Link
        href="/#catalogue"
        className="px-8 py-3.5 bg-carbon text-paper text-[13px] uppercase tracking-widest hover:bg-carbon/85 transition-colors"
      >
        Return to Catalogue
      </Link>
    </div>
  );
}

