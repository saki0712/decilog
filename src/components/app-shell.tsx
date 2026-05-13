import { cn } from "@/lib/utils";

export function AppShell() {
  return (
    <main className="page-shell">
      <section className={cn("intro-panel")}>
        <p className="eyebrow">Decilog</p>
        <h1>Project initialized</h1>
        <p className="lede">
          Next.js, TypeScript, ESLint, Prettier, and the base folder structure
          are ready.
        </p>
      </section>
    </main>
  );
}
