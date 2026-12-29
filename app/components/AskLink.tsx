"use client";

/** Goes to the form on this page and starts the message with what the visitor was looking at. */
export function AskLink({ about, className = "btn" }: { about: string; className?: string }) {
  const start = () => window.dispatchEvent(new CustomEvent("azuo:start", { detail: `I'd like to know more about ${about}.` }));
  return <a href="#contact" className={className} onClick={start}>Ask about {about}</a>;
}
