import { ReactNode } from "react";
import { AIAssistant } from "@/components/chat/AIAssistant";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <SmoothScroll>
      <div className="cinematic-grain" aria-hidden />
      <Navbar />
      {children}
      <Footer />
      <AIAssistant />
    </SmoothScroll>
  );
}
