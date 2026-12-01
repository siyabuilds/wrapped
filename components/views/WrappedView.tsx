import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WrappedCarousel } from "@/components/wrapped";
import type { WrappedStats } from "@/types/wrapped";
interface WrappedViewProps { stats: WrappedStats; onBack: () => void; }
export function WrappedView({ stats, onBack }: WrappedViewProps) { return <main className="site-shell min-h-dvh px-3 py-4 sm:px-6 sm:py-6"><header className="mx-auto flex max-w-2xl items-center justify-between pb-5"><Button onClick={onBack} variant="ghost" className="rounded-none px-0 hover:bg-transparent"><ArrowLeft /> Home</Button><span className="brand-mark hidden sm:inline-flex">GITHUB WRAPPED</span><span className="eyebrow">@{stats.username}</span></header><WrappedCarousel stats={stats} /></main>; }
