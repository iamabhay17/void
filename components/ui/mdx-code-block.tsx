"use client";

import * as React from "react";
import { DownloadIcon, FileCodeIcon, WrapTextIcon } from "lucide-react";

import { useHighlightedCode } from "@/hooks/use-highlighted-code";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";

// The project's `ghost` button is a filled pill; inside the code block header
// the actions should read as quiet, transparent icon buttons.
const iconButton =
  "size-8 rounded-md border-transparent bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground [&_svg]:size-4!";

const EXTENSIONS: Record<string, string> = {
  typescript: "ts",
  ts: "ts",
  tsx: "tsx",
  javascript: "js",
  js: "js",
  jsx: "jsx",
  bash: "sh",
  sh: "sh",
  shell: "sh",
  css: "css",
  html: "html",
  json: "json",
  markdown: "md",
  md: "md",
  python: "py",
  py: "py",
  sql: "sql",
  yaml: "yml",
  yml: "yml",
  diff: "diff",
};

function download(value: string, filename: string) {
  const url = URL.createObjectURL(new Blob([value], { type: "text/plain" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/** Renders a markdown code fence with the shadcn CodeBlock + Shiki. */
export function MdxCodeBlock({
  code,
  language,
  title,
  className,
}: {
  code: string;
  language: string;
  title?: string;
  className?: string;
}) {
  const [wrap, setWrap] = React.useState(false);
  const value = code.replace(/\n$/, "");
  const lines = useHighlightedCode(value, language);

  const ext = EXTENSIONS[language.toLowerCase()] ?? "txt";
  const filename = title ?? `snippet.${ext}`;

  return (
    <CodeBlock className={cn("text-xs md:text-[0.8125rem]", className)}>
      <CodeBlockHeader>
        <CodeBlockTitle className="text-label-sm [&_svg:not([class*='size-'])]:size-4">
          <FileCodeIcon />
          {filename}
        </CodeBlockTitle>
        <CodeBlockActions>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Wrap lines"
            aria-pressed={wrap}
            className={iconButton}
            onClick={() => setWrap(!wrap)}
          >
            <WrapTextIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Download"
            className={iconButton}
            onClick={() => download(value, filename.split("/").pop()!)}
          >
            <DownloadIcon />
          </Button>
          <CodeBlockCopyButton value={value} size="icon" className={iconButton} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap={wrap} lineNumbers>
        {lines.map((line, index) => (
          <CodeBlockLine key={index}>{line}</CodeBlockLine>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  );
}
