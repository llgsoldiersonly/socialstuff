import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig, getStaticFiles } from "remotion";
import { Video } from "@remotion/media";

type Props = {
  clip: string;
  fallbackImage: string;
  durationInFrames: number;
};

const fileExists = (src: string) => {
  const files = getStaticFiles();
  const needle = decodeURIComponent(src.split("/").pop() ?? "");
  return files.some((f) => decodeURIComponent(f.src).endsWith(needle));
};

export const SceneClip: React.FC<Props> = ({ clip, fallbackImage, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hasClip = fileExists(clip);
  const hasImage = fileExists(fallbackImage);

  const fadeIn = interpolate(frame, [0, fps * 0.25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - fps * 0.25, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const opacity = Math.min(fadeIn, fadeOut);

  if (hasClip) {
    return (
      <AbsoluteFill style={{ opacity, backgroundColor: "#000" }}>
        <Video
          src={clip}
          trimAfter={durationInFrames}
          objectFit="cover"
          style={{ width: "100%", height: "100%" }}
        />
      </AbsoluteFill>
    );
  }

  if (hasImage) {
    const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.08]);
    const drift = interpolate(frame, [0, durationInFrames], [0, -20]);
    return (
      <AbsoluteFill style={{ opacity, backgroundColor: "#000", overflow: "hidden" }}>
        <Img
          src={fallbackImage}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom}) translateY(${drift}px)`,
            transformOrigin: "center center",
          }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        opacity,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          color: "#71717A",
          fontFamily: "ui-monospace, Menlo, monospace",
          fontSize: 28,
          textAlign: "center",
          padding: 40,
          maxWidth: 800,
        }}
      >
        Drop the source image at:
        <br />
        <span style={{ color: "#A1A1AA" }}>{decodeURIComponent(fallbackImage.split("/public/")[1] ?? fallbackImage)}</span>
        <br />
        <br />
        or generate the clip via <span style={{ color: "#FACC15" }}>npm run generate:miv</span>
      </div>
    </AbsoluteFill>
  );
};
