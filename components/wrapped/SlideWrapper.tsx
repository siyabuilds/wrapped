import type { ReactNode } from "react";
interface SlideWrapperProps { children: ReactNode; className?: string; }
export function SlideWrapper({ children, className = "" }: SlideWrapperProps) { return <div className={`flex-[0_0_100%] min-w-0 px-1 pb-2 ${className}`}><div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500">{children}</div></div>; }
