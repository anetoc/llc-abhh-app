import Link from "next/link";
import type { ReactNode } from "react";

export function ChapterLayout({
  backHref,
  title,
  children,
}: {
  backHref: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen pb-24 pt-4">
      <div className="flex items-center gap-2 px-4 mb-4">
        <Link href={backHref} className="text-abhh-burgundy font-bold text-lg">‹</Link>
        <h1 className="text-sm font-bold">{title}</h1>
      </div>
      <div className="px-4">
        {children}
      </div>
    </main>
  );
}
