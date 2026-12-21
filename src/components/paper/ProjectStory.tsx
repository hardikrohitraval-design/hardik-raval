import { X } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export function openPanel(slug: string) {
  const el = document.getElementById(`panel-${slug}`);
  if (el instanceof HTMLDialogElement) el.showModal();
}

function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="kicker mb-2 font-medium">{label}</p>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <li key={item} className="border border-foreground px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-wider">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectCard({ project, lead, index }: { project: Project; lead?: boolean; index: number }) {
  return (
    <article
      data-category={project.category}
      className={cn("group flex flex-col border-t border-foreground pt-4", lead && "border-t-4 md:col-span-2 lg:col-span-3")}
    >
      <div className={cn("flex flex-1 flex-col", lead && "max-w-3xl")}>
        <p className="kicker flex items-center justify-between text-muted-foreground">
          <span>
            No. {String(index + 1).padStart(2, "0")} · {project.category}
          </span>
          <span className="border border-foreground px-1.5 py-0.5 text-foreground">{project.status}</span>
        </p>
        <h3 className={cn("mt-3 font-display font-black uppercase leading-[1] tracking-tight", lead ? "text-4xl sm:text-5xl" : "text-2xl sm:text-[1.7rem]")}>
          {project.title}
        </h3>
        <p className={cn("mt-3 leading-relaxed", lead ? "text-lg" : "text-[0.95rem]")}>{project.dek}</p>
        <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground">
          {[...project.components, ...project.technologies].slice(0, lead ? 6 : 4).join(" / ")}
        </p>
        <div className="mt-auto pt-5">
          <button type="button" data-open={project.slug} onClick={() => openPanel(project.slug)} className="btn-paper">
            Read more
          </button>
        </div>
      </div>
    </article>
  );
}

/** The full article, opened from "Read more". A native dialog, so Escape and focus work for free. */
export function ProjectPanel({ project }: { project: Project }) {
  const titleId = `panel-title-${project.slug}`;

  return (
    <dialog
      id={`panel-${project.slug}`}
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="article-panel m-auto max-h-[92vh] w-[min(48rem,94vw)] overflow-y-auto border border-foreground bg-background p-0 text-foreground"
    >
      <div className="p-5 sm:p-8">
        <div className="rule-heavy flex items-center justify-between border-b border-foreground py-2">
          <span className="kicker font-medium">
            {project.category} · {project.status}
          </span>
          <form method="dialog">
            <button type="submit" className="kicker inline-flex items-center gap-1.5 hover:underline" aria-label="Close article">
              Close <X className="size-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>

        <h3 id={titleId} className="mt-6 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-2xl font-display text-xl italic leading-snug">{project.dek}</p>
        <p className="kicker mt-4 text-muted-foreground">By Hardik Raval</p>

        <div className="mt-6 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            {project.article.map((para, i) => (
              <p key={para} className={cn("mb-4 leading-relaxed", i === 0 && "dropcap")}>
                {para}
              </p>
            ))}
          </div>
          <div className="space-y-5 border-t border-foreground pt-5 lg:col-span-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <TagList label="Components" items={project.components} />
            <TagList label="Technologies" items={project.technologies} />
          </div>
        </div>
      </div>
    </dialog>
  );
}
