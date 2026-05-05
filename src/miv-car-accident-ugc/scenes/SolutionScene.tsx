import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { SceneClip } from "../components/SceneClip";
import { KineticText } from "../components/KineticText";
import { PhoneCard } from "../components/PhoneCard";
import { SCENES } from "../tokens";

export const SolutionScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const scene = SCENES[2];
  const durationInFrames = Math.round(scene.durationSeconds * fps);

  return (
    <AbsoluteFill>
      <SceneClip
        clip={scene.clip}
        fallbackImage={scene.sourceImage}
        durationInFrames={durationInFrames}
      />
      <KineticText
        position="left-middle"
        smallLabel={scene.badge}
        maxWidthPct={48}
        fontSizeRem={0.85}
        segments={[
          { text: "Find out what" },
          { text: "accidents like", newline: true, highlight: true },
          { text: "yours may", newline: true },
          { text: "be worth.", newline: true },
        ]}
      />
      <PhoneCard />
    </AbsoluteFill>
  );
};
