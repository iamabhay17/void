"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Animated tabs.
 *
 * Same API as the previous shadcn-style tabs, but the active state is drawn by
 * a clip-path reveal: TabsList renders its triggers twice — the real,
 * interactive row, and an aria-hidden overlay row in active styling. The
 * overlay is clipped to the active tab's box (via Base UI's indicator CSS
 * vars) and the clip-path transitions between tabs.
 */

const OverlayContext = React.createContext(false)

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const tabsIndicatorBase =
  "pointer-events-none absolute inset-0 flex items-center justify-center transition-[clip-path] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[clip-path] motion-reduce:transition-none group-data-vertical/tabs:flex-col"

// Default highlight background per variant; replaced entirely when the caller
// passes indicatorClassName (so its dark: variant can't leak through).
const tabsIndicatorBackground = {
  default: "bg-background dark:bg-input/30",
  line: "gap-1 bg-transparent",
} as const

function TabsList({
  className,
  variant = "default",
  indicatorClassName,
  indicatorRadius = "var(--radius-md)",
  children,
  ...props
}: TabsPrimitive.List.Props &
  VariantProps<typeof tabsListVariants> & {
    /** Classes for the clipped active layer (e.g. its background). */
    indicatorClassName?: string
    /** Corner radius of the active highlight. */
    indicatorRadius?: string
  }) {
  // The line variant's underline sits below the tab, so let the clip extend.
  const bottomOffset = variant === "line" ? 6 : 0

  const listRef = React.useRef<HTMLDivElement>(null)
  const overlayRef = React.useRef<HTMLDivElement>(null)

  // Measure the active tab ourselves and write the clip-path directly to the
  // overlay (no React re-render mid-animation). Re-measures when the active
  // tab changes (data-active attribute) or anything resizes (fonts, viewport).
  React.useLayoutEffect(() => {
    const list = listRef.current
    const overlay = overlayRef.current
    if (!list || !overlay) return

    let placed = false
    const update = () => {
      const tab = list.querySelector<HTMLElement>(
        '[data-slot="tabs-trigger"][data-active]'
      )
      if (!tab || tab.offsetWidth === 0) {
        overlay.style.visibility = "hidden"
        placed = false
        return
      }
      const left = tab.offsetLeft
      const top = tab.offsetTop
      const right = list.clientWidth - left - tab.offsetWidth
      const bottom = list.clientHeight - top - tab.offsetHeight - bottomOffset
      // Snap into place the first time; animate subsequent moves.
      overlay.style.transition = placed ? "" : "none"
      overlay.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round ${indicatorRadius})`
      overlay.style.visibility = "visible"
      if (!placed) {
        void overlay.offsetWidth // flush so the next change transitions
        overlay.style.transition = ""
        placed = true
      }
    }

    update()
    const mutations = new MutationObserver(update)
    mutations.observe(list, {
      attributes: true,
      attributeFilter: ["data-active"],
      subtree: true,
    })
    const resizes = new ResizeObserver(update)
    resizes.observe(list)
    list
      .querySelectorAll('[data-slot="tabs-trigger"]')
      .forEach((tab) => resizes.observe(tab))
    return () => {
      mutations.disconnect()
      resizes.disconnect()
    }
  }, [bottomOffset, indicatorRadius, children])

  return (
    <TabsPrimitive.List
      ref={listRef}
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {children}
      <div
        ref={overlayRef}
        aria-hidden
        data-slot="tabs-indicator"
        className={cn(
          "rounded-lg p-[3px] group-data-vertical/tabs:h-fit",
          className,
          tabsIndicatorBase,
          // The layer must sit exactly on the list's padding box.
          "absolute inset-0 m-0 h-auto w-auto border-0 shadow-none",
          indicatorClassName ?? tabsIndicatorBackground[variant ?? "default"]
        )}
        style={{ visibility: "hidden" }}
      >
        <OverlayContext.Provider value={true}>{children}</OverlayContext.Provider>
      </div>
    </TabsPrimitive.List>
  )
}

const tabsTriggerBase = cn(
  "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-foreground/60 transition-colors group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:py-[calc(--spacing(1.25))] hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  "after:absolute after:bg-foreground after:opacity-0 group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5"
)

function TabsTrigger({
  className,
  activeClassName,
  children,
  ...props
}: TabsPrimitive.Tab.Props & {
  /** Extra classes for the trigger as it appears inside the active highlight. */
  activeClassName?: string
}) {
  const isOverlay = React.useContext(OverlayContext)

  if (isOverlay) {
    // Visual replica only: same layout, active text styling, background comes
    // from the clipped indicator layer so the highlight reads as one shape.
    return (
      <span
        data-slot="tabs-trigger-overlay"
        className={cn(
          tabsTriggerBase,
          "text-foreground dark:text-foreground",
          "group-data-[variant=line]/tabs-list:after:opacity-100",
          className,
          "bg-transparent hover:bg-transparent",
          activeClassName
        )}
      >
        {children as React.ReactNode}
      </span>
    )
  }

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(tabsTriggerBase, className)}
      {...props}
    >
      {children}
    </TabsPrimitive.Tab>
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-xs/relaxed outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
