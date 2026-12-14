import { createFileRoute } from "@tanstack/react-router";
import { Headline, Reveal, SectionLabel } from "@/components/paper/Headline";
import { interests } from "@/content/desk";

const title = "Beyond the Technology Desk — Interests | The Hardik Times";
const description =
  "Away from the workbench, Hardik Raval enjoys drawing, football, cricket, gaming, robotics, electronics and creative projects.";

export const Route = createFileRoute("/beyond")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: BeyondPage,
});

function BeyondPage() {
  return (
    <section aria-labelledby="beyond-headline">
      <SectionLabel label="Interests" folio="D1" />
      <div id="beyond-headline">
        <Headline as="h1" lines={["Beyond the", "technology desk."]} className="text-[clamp(2.5rem,8.5vw,6.5rem)]" />
      </div>
      <p className="mt-6 max-w-2xl font-display text-xl italic leading-snug">
        I enjoy drawing, creating new things, playing games, and learning activities that are creative and fun.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 border-t border-foreground pt-6 md:grid-cols-4 lg:grid-cols-7 lg:gap-x-4">
        {interests.map((item, i) => (
          <Reveal key={item.title}>
            <figure className="group">
              <div className="overflow-hidden border border-foreground">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={836}
                  height={1254}
                  className="news-photo aspect-[2/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3">
                <p className="kicker text-muted-foreground">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-1 font-display text-xl font-black uppercase leading-none tracking-tight">{item.title}</h2>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{item.text}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 font-mono text-[0.6875rem] uppercase tracking-wider text-muted-foreground">Illustrative images.</p>
    </section>
  );
}
