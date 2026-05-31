"use client";

import { useEffect, useState } from "react";

const heroLines = [
  "$ whoami",
  "> mallikarjun_gd",
  "> ai_engineer",
  "> open_source_builder",
  "> problem_solver",
  "",
  "$ cat skills.txt",
  "> docker",
  "> kubernetes",
  "> python",
  "> cpp",
  "> react",
  "> nextjs",
  "> ai/ml",
  "> devops",
  "> linux",
];

const careerLines = [
  "$ career.log",
  "> passion.commit()",
  "> curiosity.push()",
  "> impact.merge()",
  "",
  "while (learning) {",
  "  build();",
  "  break_things();",
  "  fix_things();",
  "  share_knowledge();",
  "}",
  "",
  "> exit.success()",
];

type TerminalPanelProps = {
  variant?: "hero" | "career";
};

export function TerminalPanel({ variant = "hero" }: TerminalPanelProps) {
  const lines = variant === "career" ? careerLines : heroLines;
  const [visibleLines, setVisibleLines] = useState<string[]>([]);

  useEffect(() => {
    const timers = lines.map((line, index) =>
      window.setTimeout(() => {
        setVisibleLines((current) => [...current, line]);
      }, 120 * (index + 1)),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [lines]);

  return (
    <div className="terminal-panel" aria-label="terminal panel">
      <div className="terminal-top">
        <span />
        <span />
        <span />
      </div>
      <div className="terminal-body">
        {visibleLines.map((line, index) => (
          <p key={`${variant}-${index}`}>{line || "\u00A0"}</p>
        ))}
      </div>
    </div>
  );
}
