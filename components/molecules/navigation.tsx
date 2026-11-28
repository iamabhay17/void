"use client";

import { motion } from "motion/react";
import { Container } from "./container";
import {
  IconBookmark,
  IconBrandGithub,
  IconHome,
  IconPhoto,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { haptic } from "@/lib/haptic";
import { ThemeToggler } from "../ui/theme-toggler";
import { Link } from "next-view-transitions";
import { usePathname, useRouter } from "next/navigation";
import { memo, useCallback, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

export const Navigation = memo(function Navigation() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Container className="py-6">
        <div className="flex justify-between items-center">
          <SiteHeading />
          <nav className="hidden md:block">
            <NavDock isMobile={false} />
          </nav>
        </div>
      </Container>
    </motion.header>
  );
});

const SiteHeading = memo(function SiteHeading() {
  return (
    <Link href="/" className="group">
      <h3 className="text-sm text-muted-foreground transition-colors duration-150">
        <span className="text-primary font-medium group-hover:text-primary/80 transition-colors duration-150">
          Abhay Bhardwaj{" "}
        </span>
        <span className="group-hover:text-foreground transition-colors duration-150">
          — Design Engineer
        </span>
      </h3>
    </Link>
  );
});

const NAV_ITEMS = [
  {
    href: "/",
    label: "Home",
    icon: IconHome,
  },
  {
    href: "/blog",
    label: "Blogs",
    icon: IconBookmark,
  },
  {
    href: "/playground",
    label: "Playground",
    icon: IconPhoto,
  },
  {
    href: "https://www.github.com/iamabhay17",
    label: "Github",
    icon: IconBrandGithub,
  },
];

export const NavDock = memo(function NavDock({
  isMobile = false,
}: {
  isMobile?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const handleActiveTab = useCallback(
    (to: string) => {
      haptic();
      router.push(to);
    },
    [router],
  );

  // Optimistic active tab: moves the highlight on click instead of waiting
  // for the route to finish loading, then stays in sync with the URL.
  const [activeHref, setActiveHref] = useState(pathname);
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setActiveHref(pathname);
  }

  const activeValue = NAV_ITEMS.some((item) => item.href === activeHref)
    ? activeHref
    : null;

  return (
    <nav>
      <div
        className={cn(
          "flex bg-white dark:bg-black rounded-full p-1 border border-border",
          // Mobile: never wider than the page content (viewport − 2 × 24px gutter)
          isMobile && "max-w-[calc(100vw-3rem)] p-1.5",
        )}
      >
        <Tabs
          value={activeValue}
          onValueChange={(value: string) => {
            if (!value.startsWith("http")) setActiveHref(value);
            handleActiveTab(value);
          }}
        >
          <TabsList
            className="h-auto bg-transparent p-0 rounded-full"
            indicatorClassName="bg-muted"
            indicatorRadius="9999px"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <TabsTrigger
                  key={item.href}
                  value={item.href}
                  data-tab={item.label}
                  aria-label={isMobile ? item.label : undefined}
                  className={cn(
                    "h-8 flex-none rounded-full text-xs/relaxed font-medium text-muted-foreground hover:bg-muted/70 hover:text-muted-foreground dark:text-muted-foreground dark:hover:text-muted-foreground",
                    isMobile ? "size-11 h-11 px-0" : "px-2.5",
                  )}
                  activeClassName="text-primary dark:text-primary"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  {isMobile ? (
                    // `size-4.5` class opts out of TabsTrigger's default
                    // `[&_svg:not([class*='size-'])]:size-3.5` icon sizing.
                    <Icon size={18} stroke={1.75} className="size-4.5" />
                  ) : (
                    item.label
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
        <span
          className={cn("mx-1 my-auto w-px bg-border", isMobile ? "h-6" : "h-4")}
          aria-hidden="true"
        />
        <ThemeToggler
          iconSize={isMobile ? 18 : 16}
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 hover:bg-muted/70",
            isMobile ? "size-11" : "size-8",
          )}
          style={{ WebkitTapHighlightColor: "transparent" }}
        />
      </div>
    </nav>
  );
});
