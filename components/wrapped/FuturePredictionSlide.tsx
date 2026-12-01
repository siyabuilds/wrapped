import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { WrappedStats } from "@/types/wrapped";
import { SlideWrapper } from "./SlideWrapper";

type PredictionChapter = "language" | "open-source" | "energy";

interface FuturePredictionSlideProps {
  chapter: PredictionChapter;
  prediction: string | null;
  isLoading: boolean;
  stats: WrappedStats;
  nextYear: number;
}

const predictedLanguage = (prediction: string | null, stats: WrappedStats) => {
  const candidates = [
    ...stats.languagesBreakdown.map((language) => language.name),
    "Rust", "Go", "Python", "TypeScript", "JavaScript", "Kotlin", "Swift", "Elixir", "Ruby", "Java", "C#",
  ];
  const matchedLanguage = candidates.find((language) =>
    new RegExp(`\\b${language.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(prediction || "")
  );
  return matchedLanguage || stats.topLanguage;
};

const chapterContent = (chapter: PredictionChapter, prediction: string | null, stats: WrappedStats, nextYear: number) => {
  const languageCount = stats.languagesBreakdown.length;

  if (chapter === "language") {
    return {
      slideNumber: "08 / 13",
      eyebrow: "Future file · chapter one",
      title: "LANGUAGE\nPURSUIT.",
      kicker: `${nextYear} forecast`,
      observation: `${stats.topLanguage} led your ${stats.year} work${languageCount > 1 ? `, alongside ${languageCount - 1} other language${languageCount === 2 ? "" : "s"}` : ""}.`,
      prompt: "Your next syntax crush may already be hiding in the commit history.",
      signal: `PREDICTED PURSUIT · ${predictedLanguage(prediction, stats).toUpperCase()}`,
      className: "slide-violet",
      exportClassName: "bg-[#a48cff] text-[#151719]",
      motif: "{ }",
      fileName: "language-pursuit",
    };
  }

  if (chapter === "open-source") {
    const starSignal = stats.topStarredRepo?.stars
      ? ` and ${stats.topStarredRepo.stars} star${stats.topStarredRepo.stars === 1 ? "" : "s"} on ${stats.topStarredRepo.name}`
      : "";
    return {
      slideNumber: "09 / 13",
      eyebrow: "Future file · chapter two",
      title: "OPEN\nSOURCE\nPOTENTIAL.",
      kicker: `${nextYear} possibility`,
      observation: `${stats.totalRepos} public repos and ${stats.totalCommits.toLocaleString()} commits in ${stats.year}${starSignal} make a credible contribution signal.`,
      prompt: "The next useful pull request could start with a problem only you noticed.",
      signal: "LIKELIHOOD · A PLAUSIBLE NEXT STEP",
      className: "slide-signal",
      exportClassName: "bg-[#d5ff35] text-[#151719]",
      motif: "↗",
      fileName: "open-source-potential",
    };
  }

  const rhythm = stats.weekendDayActivity > stats.weekDayActivity ? "weekend" : "weekday";
  return {
    slideNumber: "10 / 13",
    eyebrow: "Future file · chapter three",
    title: "DEVELOPER\nENERGY.",
    kicker: `${nextYear} momentum`,
    observation: `${stats.activeDays} active days, with ${stats.mostActiveDay} as your power day, point to a ${rhythm}-leaning rhythm with real follow-through.`,
    prompt: "Protect the spark, pace the marathon, and let momentum compound.",
    signal: "MOMENTUM MODE · STEADY SPARK",
    className: "slide-ink noise",
    exportClassName: "bg-[#151719] text-[#f4f0e7]",
    motif: "⚡",
    fileName: "developer-energy",
  };
};

export function FuturePredictionSlide({
  chapter,
  prediction,
  isLoading,
  stats,
  nextYear,
}: FuturePredictionSlideProps) {
  const exportCard = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const content = chapterContent(chapter, prediction, stats, nextYear);
  const displayPrediction = prediction || "The forecast is open. Make the next chapter interesting.";

  const download = async () => {
    if (!exportCard.current) return;

    setExporting(true);
    try {
      const url = await toPng(exportCard.current, {
        quality: 1,
        pixelRatio: 2,
        canvasWidth: 1080,
        canvasHeight: 1350,
        backgroundColor: chapter === "energy" ? "#151719" : undefined,
      });
      const link = document.createElement("a");
      link.download = `github-wrapped-${stats.username}-${nextYear}-${content.fileName}.png`;
      link.href = url;
      link.click();
    } finally {
      setExporting(false);
    }
  };

  return (
    <SlideWrapper>
      <article className={`slide-frame ${content.className}`}>
        <div className="slide-content">
          <div className="flex justify-between gap-4">
            <span className="stamp">{content.slideNumber}</span>
            <span className="eyebrow text-right">{content.eyebrow}</span>
          </div>
          <div className="relative my-auto">
            <span className="pointer-events-none absolute -right-2 -top-16 text-[10rem] font-bold leading-none opacity-15 sm:text-[13rem]" aria-hidden="true">{content.motif}</span>
            <p className="eyebrow">{content.kicker}</p>
            <h2 className="display relative mt-3 whitespace-pre-line text-5xl sm:text-7xl">{content.title}</h2>
            <p className="mono relative mt-5 text-xs font-bold tracking-[0.12em]">{content.signal}</p>
            <p className="mt-7 max-w-md border-l-2 border-current pl-4 text-base leading-relaxed sm:text-lg">{content.observation}</p>
            <div className="mt-6 border-2 border-current bg-white/20 p-4 text-lg leading-relaxed sm:p-5 sm:text-xl">
              {isLoading ? <span className="flex items-center gap-3"><Loader2 className="animate-spin" /> Reading the signals...</span> : `“${displayPrediction}”`}
            </div>
          </div>
          <div className="flex items-end justify-between gap-4">
            <p className="mono max-w-xs text-xs leading-relaxed">{content.prompt}</p>
            <Button onClick={download} disabled={exporting || isLoading} size="sm" className="shrink-0 rounded-none bg-foreground text-background hover:bg-foreground">
              <Download /> {exporting ? "Preparing..." : "Download PNG"}
            </Button>
          </div>
        </div>
      </article>

      <div className="pointer-events-none absolute -left-2500 top-0">
        <div ref={exportCard} className={`relative flex h-337.5 w-270 flex-col overflow-hidden p-20 ${content.exportClassName}`}>
          <span className="absolute -right-8 -top-24 text-[420px] font-bold leading-none opacity-15" aria-hidden="true">{content.motif}</span>
          <div className="relative flex items-center justify-between font-mono text-2xl font-bold tracking-[0.14em]">
            <span>GITHUB WRAPPED</span>
            <span>{nextYear} FORECAST</span>
          </div>
          <div className="relative my-auto max-w-210">
            <p className="font-mono text-2xl font-semibold uppercase tracking-[0.16em]">{content.eyebrow}</p>
            <h2 className="mt-8 whitespace-pre-line text-[112px] font-semibold leading-[0.82] tracking-[-0.075em]">{content.title}</h2>
            <p className="mt-10 font-mono text-2xl font-bold tracking-[0.14em]">{content.signal}</p>
            <p className="mt-16 border-l-4 border-current pl-8 text-3xl leading-relaxed">{content.observation}</p>
            <p className="mt-12 border-2 border-current bg-white/15 p-8 text-4xl leading-snug">“{displayPrediction}”</p>
          </div>
          <div className="relative border-t-2 border-current pt-6 font-mono text-xl leading-relaxed">
            <p>{content.prompt}</p>
            <p className="mt-8 opacity-70">github-wrapped · public activity, artfully arranged</p>
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
}
