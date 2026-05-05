import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SceneClip } from "../components/SceneClip";
import { COLORS, SCENES } from "../tokens";

const FONT_FAMILY = "Inter, system-ui, -apple-system, sans-serif";

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = SCENES[3];
  const durationInFrames = Math.round(scene.durationSeconds * fps);

  const enter = interpolate(frame, [fps * 0.1, fps * 0.55], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enter, [0, 1], [24, 0]);

  const underline = interpolate(frame, [fps * 0.55, fps * 1.15], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtextEnter = interpolate(frame, [fps * 0.9, fps * 1.4], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <SceneClip
        clip={scene.clip}
        fallbackImage={scene.sourceImage}
        durationInFrames={durationInFrames}
      />

      <AbsoluteFill style={{ padding: 70, justifyContent: "flex-start", paddingTop: 220 }}>
        <div style={{ opacity: enter, transform: `translateY(${translateY}px)` }}>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              color: COLORS.white,
              fontSize: 28,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              backgroundColor: "rgba(0,0,0,0.7)",
              padding: "8px 14px",
              borderRadius: 6,
              display: "inline-block",
              marginBottom: 28,
            }}
          >
            {scene.badge}
          </div>

          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 800,
              color: COLORS.white,
              fontSize: 110,
              lineHeight: 1.05,
              letterSpacing: -1,
              textShadow: "0 4px 30px rgba(0,0,0,0.85)",
            }}
          >
            Go to
          </div>

          <div style={{ position: "relative", display: "inline-block", marginTop: 12 }}>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 800,
                color: COLORS.yellow,
                fontSize: 100,
                lineHeight: 1.0,
                letterSpacing: -2,
                textShadow: "0 4px 30px rgba(0,0,0,0.85)",
              }}
            >
              myinjuryvalue.com
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: -6,
                height: 8,
                width: `${underline * 100}%`,
                backgroundColor: COLORS.yellow,
                borderRadius: 4,
                boxShadow: `0 2px 10px ${COLORS.yellow}88`,
              }}
            />
          </div>

          <div
            style={{
              opacity: subtextEnter,
              transform: `translateY(${interpolate(subtextEnter, [0, 1], [16, 0])}px)`,
              marginTop: 36,
              fontFamily: FONT_FAMILY,
              fontWeight: 600,
              color: COLORS.white,
              fontSize: 38,
              lineHeight: 1.3,
              maxWidth: "85%",
              textShadow: "0 2px 12px rgba(0,0,0,0.85)",
            }}
          >
            Takes 2 minutes.
            <br />
            See what similar accidents
            <br />
            have recently paid out.
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
