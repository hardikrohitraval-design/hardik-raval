import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GearDivider } from "@/components/paper/Gear";
import { Headline, Reveal, SectionLabel } from "@/components/paper/Headline";
import { Sketch } from "@/components/paper/Sketch";
import { projects } from "@/content/projects";
import { pages, site } from "@/content/site";
import { cn } from "@/lib/utils";

const title = "The Hardik Times — Hardik Raval | Small Steps, Big Dreams";
const description =
  "The newspaper-style portfolio of Hardik Raval: student, coder, robotics enthusiast and creative explorer. Arduino, electronics, robots and web projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.author,
          description: "Student, coder, robotics enthusiast and creative explorer.",
          url: site.github,
        }),
      },
    ],
  }),
  component: FrontPage,
});

function FrontPage() {
  const inside = pages.filter((p) => p.to !== "/");
  return (
    <>
      <section aria-labelledby="front-headline">
        <SectionLabel label="Featured Story" folio="A1" />

        <div id="front-headline">
          <Headline
            as="h1"
            lines={["Young mind.", "Big ideas.", "Endless possibilities."]}
            className="text-[clamp(2.6rem,9.2vw,7rem)]"
          />
        </div>
        <p className="mt-6 max-w-3xl font-display text-xl italic leading-snug sm:text-2xl">
          Meet Hardik Raval — Student, Coder, Robotics Enthusiast and Creative Explorer.
        </p>

        <div className="mt-8 grid gap-8 border-t border-foreground pt-6 lg:grid-cols-12 lg:gap-0">
          <Reveal className="lg:col-span-7 lg:pr-8">
            <p className="kicker mb-3 flex items-center justify-between gap-4 font-medium">
              By Hardik Raval
              <Sketch kind="dimension" className="hidden shrink-0 sm:block" />
            </p>
            <p className="dropcap text-lg leading-relaxed sm:text-xl">
              Hello! My name is Hardik Raval. I am a student and I love learning new things. I am interested in coding,
              Arduino, electronics, and creative projects.
            </p>
            <p className="mt-4 text-lg leading-relaxed sm:text-xl">
              I believe that every small step helps us achieve big dreams.
            </p>
            <Link to="/projects" className="btn-ink mt-6 w-full sm:w-auto">
              Explore my work <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="mt-4">
              <Link to="/story" className="kicker underline underline-offset-4">
                Continue reading on A2
              </Link>
            </p>
          </Reveal>

          <aside aria-label="In this edition" className="lg:col-span-5 lg:border-l lg:border-foreground lg:pl-6">
            <p className="kicker mb-3 border-b border-foreground pb-2 font-medium">In this edition</p>
            <ul>
              {inside.map((p) => (
                <li key={p.to} className="border-b border-rule">
                  <Link to={p.to} className="group flex items-baseline justify-between gap-3 py-2.5">
                    <span className="font-display text-lg font-bold group-hover:underline">{p.label}</span>
                    <span className="kicker text-muted-foreground">{p.folio}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="kicker text-muted-foreground">On the desk</dt>
                <dd className="mt-1">Coding, Arduino, electronics and creative projects.</dd>
              </div>
              <div>
                <dt className="kicker text-muted-foreground">Off the desk</dt>
                <dd className="mt-1">Drawing, games, football and cricket.</dd>
              </div>
              <div>
                <dt className="kicker text-muted-foreground">Motto</dt>
                <dd className="mt-1 font-display text-lg italic">{site.tagline}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <GearDivider />

      <section aria-labelledby="front-inventions">
        <SectionLabel label="From the Inventions Desk" folio="B1" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div id="front-inventions">
            <Headline lines={["From ideas", "to inventions."]} className="text-4xl sm:text-6xl" />
          </div>
          <Link to="/projects" className="btn-paper">
            All {projects.length} stories <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0">
          {projects.slice(0, 3).map((p, i) => {
            return (
              <Reveal key={p.slug} className={i > 0 ? "md:border-l md:border-foreground md:pl-6" : "md:pr-6"}>
                <article className={cn("border-t-4 border-foreground pt-4", i === 1 && "md:pr-6")}>
                  <p className="kicker text-muted-foreground">
                    {p.category} · {p.status}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-black uppercase leading-none tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed">{p.dek}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
