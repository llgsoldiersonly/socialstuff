import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { SceneClip } from "../components/SceneClip";
import { KineticText } from "../components/KineticText";
import { SCENES } from "../tokens";

export const HookScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const scene = SCENES[0];
  const durationInFrames = Math.round(scene.durationSeconds * fps);

  return (
    <AbsoluteFill>
      <SceneClip
        clip={scene.clip}
        fallbackImage={scene.sourceImage}
        durationInFrames={durationInFrames}
      />
      <KineticText
        position="bottom"
        smallLabel={scene.badge}
        segments={[
          { text: "Did you get" },
          { text: "in a car ", newline: true },
          { text: "accident?", highlight: true },
        ]}
      />
    </AbsoluteFill>
  );
};
