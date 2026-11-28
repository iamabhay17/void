"use client";

import { LayoutGroup, MotionConfig } from "motion/react";
import { ThemeProvider } from "./theme-provider";
import { ViewTransitions } from "next-view-transitions";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
    <LayoutGroup>
      <ViewTransitions>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </ViewTransitions>
    </LayoutGroup>
    </MotionConfig>
  );
}
