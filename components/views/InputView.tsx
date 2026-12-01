import { useState } from "react";
import { ArrowRight, Check, Github, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const GITHUB_USERNAME_REGEX = /^(?!-)(?!.*--)[a-zA-Z0-9-]{1,39}(?<!-)$/;

interface InputViewProps { onSubmit: (username: string) => void; }

export function InputView({ onSubmit }: InputViewProps) {
  const [username, setUsername] = useState("");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = username.trim();
    if (!value) return setValidationError("Enter a GitHub username to start.");
    if (!GITHUB_USERNAME_REGEX.test(value)) {
      return setValidationError("Use 1–39 letters, numbers, or single hyphens.");
    }
    setValidationError("");
    onSubmit(value);
  };

  return (
    <main className="landing-shell">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <span className="brand-mark">GITHUB WRAPPED</span>
        <span className="eyebrow hidden sm:block">Public data · Your year, decoded</span>
      </header>
      <section className="landing-grid relative border-y-2 border-foreground px-5 py-12 sm:px-8 sm:py-18 lg:py-24">
        <div className="absolute -right-16 top-10 size-64 rounded-full border-[28px] border-secondary opacity-80 sm:size-96" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-2"><Sparkles className="size-3" /> The annual developer retrospective</p>
            <h1 className="display max-w-3xl text-[clamp(4rem,11vw,9.5rem)]">YOUR YEAR<br /><i className="font-serif font-normal">in</i> <span className="inline-block bg-secondary px-2 not-italic">CODE.</span></h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/70 sm:text-xl">A sharp, shareable story of the projects, patterns, and late-night commits that made your year on GitHub.</p>
          </div>
          <div className="editorial-card noise w-full max-w-xl justify-self-end p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b-2 border-foreground pb-5">
              <div><p className="eyebrow">Start your story</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Who are we wrapping?</h2></div>
              <Github className="size-8" aria-hidden="true" />
            </div>
            <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
              <label className="eyebrow" htmlFor="github-username">GitHub username</label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Input id="github-username" value={username} onChange={(event) => { setUsername(event.target.value); setValidationError(""); }} placeholder="octocat" autoComplete="username" aria-invalid={Boolean(validationError)} aria-describedby={validationError ? "username-error" : "username-help"} className="h-14 rounded-none border-2 border-foreground bg-card px-4 text-lg shadow-none focus-visible:ring-0" />
                <Button type="submit" size="lg" className="h-14 rounded-none bg-foreground px-6 text-background hover:bg-foreground sm:shrink-0">Create mine <ArrowRight className="size-4" /></Button>
              </div>
              {validationError ? <p id="username-error" className="mono text-sm text-destructive" role="alert">{validationError}</p> : <p id="username-help" className="mono text-xs text-muted-foreground">Example: octocat</p>}
            </form>
            <div className="mt-7 flex items-start gap-3 border-t border-foreground/20 pt-5 text-sm leading-relaxed text-foreground/70"><Check className="mt-0.5 size-4 shrink-0" /> Only public GitHub activity is read. Nothing is posted or stored from your account.</div>
          </div>
        </div>
      </section>
      <section className="overflow-hidden border-b-2 border-foreground bg-foreground py-3 text-background"><div className="ticker-track mono flex gap-8 text-xs font-bold uppercase tracking-[.2em]"><span>COMMIT ENERGY</span><span>·</span><span>LANGUAGE DNA</span><span>·</span><span>THE REPOS YOU LEFT BEHIND</span><span>·</span><span>AI-POWERED OBSERVATIONS</span><span>·</span><span>COMMIT ENERGY</span><span>·</span><span>LANGUAGE DNA</span><span>·</span><span>THE REPOS YOU LEFT BEHIND</span><span>·</span><span>AI-POWERED OBSERVATIONS</span></div></section>
      <section className="mx-auto grid max-w-7xl gap-px bg-foreground p-px sm:grid-cols-3"><Feature number="01" title="Your public trail" text="Commits, repositories, languages, and contribution rhythm — all in one narrative." /><Feature number="02" title="Unexpected patterns" text="See the habits hiding between your activity data and project history." /><Feature number="03" title="Made to travel" text="Finish with a polished recap card sized for your social feed." /></section>
    </main>
  );
}

function Feature({ number, title, text }: { number: string; title: string; text: string }) { return <article className="bg-background p-6 sm:p-8"><span className="eyebrow">{number}</span><h2 className="mt-8 text-2xl font-semibold tracking-tight">{title}</h2><p className="mt-3 max-w-xs leading-relaxed text-muted-foreground">{text}</p></article>; }
