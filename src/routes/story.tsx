import { createFileRoute, Link } from "@tanstack/react-router";
import { Headline, Reveal, SectionLabel } from "@/components/paper/Headline";
import { Sketch } from "@/components/paper/Sketch";
import { story } from "@/content/desk";

const title = "The Story Behind the Ideas — About Hardik Raval | The Hardik Times";
const description =
  "Hardik Raval in his own words: a student who loves coding, Arduino, electronics, drawing, football and cricket, and believes small steps lead to big dreams.";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: StoryPage,
});

function StoryPage() {
  return (
    <section aria-labelledby="story-headline">
      <SectionLabel label="The Main Story" folio="A2" />
      <div id="story-headline">
        <Headline as="h1" lines={["The story", "behind the ideas."]} className="text-[clamp(2.5rem,8.5vw,6.5rem)]" />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-foreground py-3">
        <p className="kicker font-medium">By Hardik Raval · In his own words</p>
        <Sketch kind="resistor" />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <div className="news-columns text-[1.05rem] leading-[1.75] md:columns-2">
            {story.map((para, i) => (
              <p key={para} className={i === 0 ? "dropcap" : undefined}>
                {para}
              </p>
            ))}
          </div>
        </Reveal>

        <aside className="lg:col-span-4 lg:border-l lg:border-foreground lg:pl-8">
          <blockquote className="rule-heavy border-b border-foreground py-6">
            <p className="font-display text-3xl font-bold italic leading-tight sm:text-4xl">
              “Every small step helps us achieve big dreams.”
            </p>
            <footer className="kicker mt-4 text-muted-foreground">— Hardik Raval</footer>
          </blockquote>
          <p className="kicker mt-6 font-medium">Read next</p>
          <ul className="mt-2">
            <li className="border-b border-rule py-2.5">
              <Link to="/projects" className="font-display text-lg font-bold hover:underline">
                From ideas to inventions
              </Link>
            </li>
            <li className="border-b border-rule py-2.5">
              <Link to="/desk" className="font-display text-lg font-bold hover:underline">
                The Technology Desk
              </Link>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
