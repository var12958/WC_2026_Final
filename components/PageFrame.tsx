import { ReactNode } from "react";

export default function PageFrame({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="mx-auto min-h-screen w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#00bfa6]">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold uppercase leading-none tracking-normal text-white sm:text-6xl">{title}</h1>
      </div>
      {children}
    </section>
  );
}
