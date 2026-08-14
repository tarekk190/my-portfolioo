"use client";

import { useState } from "react";
import Preloader from "./Preloader";
import CustomCursor from "./CustomCursor";
import GrainOverlay from "./GrainOverlay";
import SmoothScrollWrapper from "./SmoothScrollWrapper";
import { ReadyProvider } from "@/lib/ready-context";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  return (
    <ReadyProvider ready={ready}>
      <Preloader onComplete={() => setReady(true)} />
      <CustomCursor />
      <GrainOverlay />
      <SmoothScrollWrapper>{children}</SmoothScrollWrapper>
    </ReadyProvider>
  );
}
