import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Register the custom typography tokens (globals.css @theme --text-*) as
// font sizes. Otherwise tailwind-merge treats `text-label-sm` etc. as text
// colors and drops real color classes like `text-primary-foreground`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "title-h1",
            "title-h2",
            "title-h3",
            "title-h4",
            "title-h5",
            "title-h6",
            "label-xl",
            "label-lg",
            "label-md",
            "label-sm",
            "label-xs",
            "paragraph-xl",
            "paragraph-lg",
            "paragraph-md",
            "paragraph-sm",
            "paragraph-xs",
            "subheading-md",
            "subheading-sm",
            "subheading-xs",
            "subheading-2xs",
            "doc-label",
            "doc-paragraph",
          ],
        },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
