import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { SceneClip } from "../components/SceneClip";
import { KineticText } from "../components/KineticText";
import { SCENES } from "../tokens";

export const ProblemScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const scene = SCENES[1];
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
        fontSizeRem={0.92}
        segments={[
          { text: "Got hurt?", highlight: true },
          { text: "The insurance", newline: true },
          { text: "company’s job", newline: true },
          { text: "is to pay you as", newline: true },
          { text: "little as possible.", newline: true },
        ]}
      />
    </AbsoluteFill>
  );
};
