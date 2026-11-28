// FancyButton — adapted from AlignUI FancyButton v0.0.0
// Uses cva + the project's color tokens instead of AlignUI's tv/tokens.

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const fancyButtonVariants = cva(
  [
    // base
    "group/fancy relative inline-flex shrink-0 items-center justify-center whitespace-nowrap text-label-sm outline-none select-none",
    "transition duration-200 ease-out",
    // focus
    "focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    // icons
    "[&_svg]:pointer-events-none [&_svg]:relative [&_svg]:z-10 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // disabled
    "disabled:pointer-events-none disabled:text-muted-foreground disabled:bg-muted disabled:bg-none disabled:shadow-none disabled:before:hidden disabled:after:hidden",
    "aria-disabled:pointer-events-none aria-disabled:text-muted-foreground aria-disabled:bg-muted aria-disabled:shadow-none aria-disabled:before:hidden aria-disabled:after:hidden",
  ],
  {
    variants: {
      variant: {
        neutral:
          "bg-foreground text-background shadow-fancy-neutral",
        primary:
          "bg-primary text-primary-foreground shadow-fancy-primary",
        destructive:
          "bg-destructive text-white shadow-fancy-destructive",
        basic: [
          "bg-card text-muted-foreground shadow-fancy-stroke",
          "hover:bg-muted hover:text-foreground hover:shadow-none",
        ],
      },
      size: {
        medium: "h-9 gap-2 px-3.5 text-label-sm has-[>svg:first-child]:pl-3 has-[>svg:last-child]:pr-3",
        small: "h-8 gap-1.5 px-3 text-label-sm has-[>svg:first-child]:pl-2.5 has-[>svg:last-child]:pr-2.5",
        xsmall: "h-7 gap-1 px-2.5 text-label-xs has-[>svg:first-child]:pl-2 has-[>svg:last-child]:pr-2 [&_svg:not([class*='size-'])]:size-3.5",
      },
      rounded: {
        default: "",
        full: "rounded-full",
      },
    },
    compoundVariants: [
      { rounded: "default", size: "medium", class: "rounded-[10px]" },
      { rounded: "default", size: ["small", "xsmall"], class: "rounded-lg" },
      {
        variant: ["neutral", "primary", "destructive"],
        class: [
          // before: 1px top-lit inner stroke
          "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit]",
          "before:bg-linear-to-b before:p-px before:from-white/12 before:to-transparent",
          "before:[mask-clip:content-box,border-box] before:[mask-composite:exclude] before:[mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)]",
          // after: soft sheen
          "after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-linear-to-b after:from-white after:to-transparent",
          "after:opacity-16 after:transition after:duration-200 after:ease-out",
          // hover
          "hover:after:opacity-24",
        ],
      },
    ],
    defaultVariants: {
      variant: "neutral",
      size: "medium",
      rounded: "default",
    },
  },
);

type FancyButtonProps = VariantProps<typeof fancyButtonVariants> &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    /** Render the single child element (e.g. a Link) with the button's styles. */
    asChild?: boolean;
  };

const FancyButtonRoot = React.forwardRef<HTMLButtonElement, FancyButtonProps>(
  ({ asChild, children, variant, size, rounded, className, ...rest }, ref) => {
    const classes = cn(fancyButtonVariants({ variant, size, rounded }), className);

    if (asChild && React.isValidElement<{ className?: string }>(children)) {
      return React.cloneElement(children, {
        ...rest,
        ref,
        className: cn(classes, children.props.className),
      } as React.HTMLAttributes<HTMLElement>);
    }

    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    );
  },
);
FancyButtonRoot.displayName = "FancyButtonRoot";

function FancyButtonIcon<T extends React.ElementType = "span">({
  as,
  className,
  ...rest
}: { as?: T; className?: string } & Omit<
  React.ComponentPropsWithoutRef<T>,
  "as" | "className"
>) {
  const Component = (as ?? "span") as React.ElementType;
  return (
    <Component
      aria-hidden="true"
      className={cn("relative z-10 size-4 shrink-0", className)}
      {...rest}
    />
  );
}
FancyButtonIcon.displayName = "FancyButtonIcon";

export { FancyButtonRoot as Root, FancyButtonIcon as Icon };
