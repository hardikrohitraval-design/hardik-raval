import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Headline, SectionLabel } from "@/components/paper/Headline";
import { Sketch } from "@/components/paper/Sketch";
import { site } from "@/content/site";

const title = "Letters to the Editor — Contact Hardik Raval | The Hardik Times";
const description = "Have an idea? Write to Hardik Raval. Find his GitHub page and send a letter to the editor.";

export const Route = createFileRoute("/letters")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: LettersPage,
});

const letterSchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  message: z.string().trim().min(1, "Please write your letter.").max(2000, "Please keep it under 2000 characters."),
});

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function LettersPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const canSend = site.email.length > 0;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!canSend) return;
    const data = new FormData(e.currentTarget);
    const parsed = letterSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "message") next[key] ??= issue.message;
      }
      setErrors(next);
      setSent(false);
      return;
    }
    setErrors({});
    const { name, email, message } = parsed.data;
    const subject = encodeURIComponent(`Letter to the Editor from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const field = "mt-2 w-full border border-foreground bg-transparent px-3 py-2.5 text-base placeholder:text-muted-foreground/70 focus-visible:outline-2";

  return (
    <section aria-labelledby="letters-headline">
      <SectionLabel label="Letters to the Editor" folio="E1" />
      <div id="letters-headline">
        <Headline as="h1" lines={["Have an idea?", "Write to me."]} className="text-[clamp(2.5rem,8.5vw,6.5rem)]" />
      </div>

      <div className="mt-10 grid gap-10 border-t border-foreground pt-8 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-5 lg:pr-10">
          <p className="kicker font-medium">Where to find me</p>
          <dl className="mt-3">
            <div className="border-t border-foreground py-4">
              <dt className="kicker text-muted-foreground">GitHub</dt>
              <dd className="mt-1">
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 break-all font-display text-lg font-bold underline underline-offset-4">
                  {site.github.replace("https://", "")}
                  <ArrowUpRight className="mt-1 size-4 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div className="border-t border-foreground py-4">
              <dt className="kicker text-muted-foreground">Email</dt>
              <dd className="mt-1 font-display text-lg">
                {canSend ? (
                  <a href={`mailto:${site.email}`} data-email className="font-bold underline underline-offset-4">
                    {site.email}
                  </a>
                ) : (
                  <span className="italic text-muted-foreground">To be announced</span>
                )}
              </dd>
            </div>
            <div className="border-y border-foreground py-4">
              <dt className="kicker text-muted-foreground">Social</dt>
              <dd className="mt-1 font-display text-lg">
                {site.socials.length > 0 ? (
                  <ul className="flex flex-wrap gap-4">
                    {site.socials.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="italic text-muted-foreground">Links will be printed here when provided</span>
                )}
              </dd>
            </div>
          </dl>
          <Sketch kind="led" className="mt-8" />
        </div>

        <form onSubmit={onSubmit} noValidate data-letter-form data-to={site.email} className="lg:col-span-7 lg:border-l lg:border-foreground lg:pl-10">
          <p className="kicker font-medium">Your letter</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="kicker">Name</span>
              <input name="name" type="text" autoComplete="name" maxLength={100} required className={field} aria-invalid={!!errors.name} aria-describedby="err-name" />
              <span id="err-name" role="alert" className="mt-1 block text-sm text-destructive">{errors.name}</span>
            </label>
            <label className="block">
              <span className="kicker">Your email</span>
              <input name="email" type="email" autoComplete="email" maxLength={255} required className={field} aria-invalid={!!errors.email} aria-describedby="err-email" />
              <span id="err-email" role="alert" className="mt-1 block text-sm text-destructive">{errors.email}</span>
            </label>
          </div>
          <label className="mt-5 block">
            <span className="kicker">Message</span>
            <textarea name="message" rows={7} maxLength={2000} required className={field} aria-invalid={!!errors.message} aria-describedby="err-message" />
            <span id="err-message" role="alert" className="mt-1 block text-sm text-destructive">{errors.message}</span>
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" className="btn-ink" disabled={!canSend}>
              Send letter
            </button>
            <p className="max-w-sm text-sm text-muted-foreground" role="status" data-letter-status>
              {!canSend
                ? "The editor's email address has not been printed yet, so letters cannot be sent from this page for now."
                : sent
                  ? "Your email app should now open with your letter ready to send."
                  : "Sending opens your email app with the letter ready to go."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
