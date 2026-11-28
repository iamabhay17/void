"use client";

import * as React from "react";
import { Calligraph } from "calligraph";
import { Check, Copy, Mail } from "lucide-react";
import * as FancyButton from "@/components/ui/fancy-button";

/** Primary contact actions: open mail client, or copy the address. */
export function ContactCta({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FancyButton.Root asChild variant="neutral" size="small" rounded="full">
        <a href={`mailto:${email}`}>
          <Mail />
          Email me
        </a>
      </FancyButton.Root>
      <FancyButton.Root
        variant="basic"
        size="small"
        rounded="full"
        onClick={() =>
          navigator.clipboard
            .writeText(email)
            .then(() => setCopied(true))
            .catch(() => {})
        }
        aria-label={copied ? "Email copied" : `Copy ${email}`}
      >
        <span className="inline-flex items-center gap-1.5">
          {copied ? (
            <Check className="size-4 text-emerald-700 dark:text-emerald-400" />
          ) : (
            <Copy className="size-4" />
          )}
          <Calligraph animation="snappy">{copied ? "Copied to clipboard" : email}</Calligraph>
        </span>
      </FancyButton.Root>
      <span aria-live="polite" className="sr-only">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </div>
  );
}
