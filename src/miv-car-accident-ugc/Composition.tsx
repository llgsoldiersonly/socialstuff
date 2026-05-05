import React from "react";
import { AbsoluteFill, Series, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { HookScene } from "./scenes/HookScene";
import { ProblemScene } from "./scenes/ProblemScene";
import { SolutionScene } from "./scenes/SolutionScene";
import { CtaScene } from "./scenes/CtaScene";
import { SCENE_DURATIONS_SECONDS } from "./tokens";

loadFont("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });

export const MivCarAccidentAd: React.FC = () => {
  const { fps } = useVideoConfig();
  const dur = (sec: number) => Math.round(sec * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Series>
        <Series.Sequence durationInFrames={dur(SCENE_DURATIONS_SECONDS.hook)} layout="none">
          <HookScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={dur(SCENE_DURATIONS_SECONDS.problem)} layout="none">
          <ProblemScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={dur(SCENE_DURATIONS_SECONDS.solution)} layout="none">
          <SolutionScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={dur(SCENE_DURATIONS_SECONDS.cta)} layout="none">
          <CtaScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
