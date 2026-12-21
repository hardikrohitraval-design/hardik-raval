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

      <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {interests.map((item, i) => (
          <Reveal key={item.title}>
            <article className="h-full border-t-4 border-foreground pt-4">
              <p className="font-display text-5xl font-black leading-none">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 font-display text-2xl font-black uppercase leading-none tracking-tight">{item.title}</h2>
              <p className="mt-3 leading-snug text-muted-foreground">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
