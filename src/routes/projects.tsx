import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Headline, SectionLabel } from "@/components/paper/Headline";
import { ProjectCard, ProjectPanel } from "@/components/paper/ProjectStory";
import { Sketch } from "@/components/paper/Sketch";
import { categories, projects, type Category } from "@/content/projects";

const title = "From Ideas to Inventions — Projects by Hardik Raval | The Hardik Times";
const description =
  "Feature stories on Hardik Raval's projects: a quadruped walking robot and a robotic arm in progress, a table cleaning robot, Arduino sensor builds, the Neon Highway browser game and more.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: ProjectsPage,
});

type Filter = "All" | Category;

function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...categories];
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section aria-labelledby="projects-headline">
      <SectionLabel label="Featured Project Stories" folio="B1" />
      <div className="flex items-start justify-between gap-6">
        <div id="projects-headline">
          <Headline as="h1" lines={["From ideas", "to inventions."]} className="text-[clamp(2.5rem,8.5vw,6.5rem)]" />
        </div>
        <div className="hidden flex-col items-end gap-3 pt-3 md:flex">
          <Sketch kind="chip" />
          <Sketch kind="led" />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-foreground py-3" role="group" aria-label="Filter stories by category">
        <span className="kicker mr-2 text-muted-foreground">Filter</span>
        {filters.map((f) => (
          <button key={f} type="button" data-filter={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className="btn-paper">
            {f}
          </button>
        ))}
        <span className="kicker ml-auto text-muted-foreground" aria-live="polite" data-filter-count>
          {shown.length} {shown.length === 1 ? "story" : "stories"}
        </span>
      </div>

      <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={projects.indexOf(p)} lead={filter === "All" && i === 0} />
        ))}
      </div>

      <p className="mt-10 border-t border-rule pt-4 font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground">
        Editor&apos;s note: the pictures on this page are concept illustrations. Real project photographs will replace them as they arrive.
      </p>

      {projects.map((p) => (
        <ProjectPanel key={p.slug} project={p} />
      ))}
    </section>
  );
}
