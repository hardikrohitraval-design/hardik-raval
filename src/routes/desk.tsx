import { createFileRoute } from "@tanstack/react-router";
import { GearDivider } from "@/components/paper/Gear";
import { Headline, Reveal, SectionLabel } from "@/components/paper/Headline";
import { Sketch } from "@/components/paper/Sketch";
import { desks, journey } from "@/content/desk";

const title = "The Technology Desk — Skills & Learning Journey | The Hardik Times";
const description =
  "What is on Hardik Raval's technology desk: programming, electronics, robotics, 3D design and creativity, plus the learning journey behind them.";

export const Route = createFileRoute("/desk")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: DeskPage,
});

function DeskPage() {
  return (
    <>
      <section aria-labelledby="desk-headline">
        <SectionLabel label="Technology" folio="C1" />
        <div id="desk-headline">
          <Headline as="h1" lines={["The technology", "desk."]} className="text-[clamp(2.5rem,8.5vw,6.5rem)]" />
        </div>

        <div className="mt-10 grid border-t border-foreground sm:grid-cols-2 lg:grid-cols-5">
          {desks.map((d, i) => (
            <Reveal key={d.title} className="border-b border-foreground py-6 sm:px-5 sm:odd:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
              <p className="kicker text-muted-foreground">Column {String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 font-display text-2xl font-black uppercase tracking-tight">{d.title}</h2>
              <ul className="mt-4">
                {d.items.map((item) => (
                  <li key={item} className="border-t border-rule py-2 text-[0.95rem]">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <GearDivider />

      <section aria-labelledby="journey-headline">
        <SectionLabel label="Learning Journey" folio="C2" />
        <div className="flex items-start justify-between gap-6">
          <div id="journey-headline">
            <Headline lines={["Every great idea", "starts somewhere."]} className="text-4xl sm:text-6xl" />
          </div>
          <Sketch kind="dimension" className="mt-3 hidden md:block" />
        </div>

        <ol className="mt-10 border-l border-foreground">
          {journey.map((step, i) => (
            <li key={step.title} className="relative pb-8 pl-8 last:pb-0 sm:pl-12">
              <span aria-hidden="true" className="absolute -left-[5px] top-3 size-[9px] rounded-full border border-foreground bg-background" />
              <Reveal className="grid gap-2 border-b border-rule pb-6 sm:grid-cols-[7rem_1fr] sm:gap-8">
                <span className="font-display text-5xl font-black leading-none">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                  <p className="mt-1 max-w-xl leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
