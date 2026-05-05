import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../tokens";

export type TextSegment = {
  text: string;
  highlight?: boolean;
  newline?: boolean;
};

type Props = {
  segments: TextSegment[];
  position: "top" | "bottom" | "left-middle";
  smallLabel?: string;
  smallLabelBelow?: string;
  fontSizeRem?: number;
  maxWidthPct?: number;
};

const FONT_FAMILY = "Inter, system-ui, -apple-system, sans-serif";

export const KineticText: React.FC<Props> = ({
  segments,
  position,
  smallLabel,
  smallLabelBelow,
  fontSizeRem = 1,
  maxWidthPct = 80,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = interpolate(frame, [fps * 0.15, fps * 0.6], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(enter, [0, 1], [24, 0]);
  const opacity = enter;

  const positionStyle: React.CSSProperties = (() => {
    if (position === "top") {
      return {
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 220,
      };
    }
    if (position === "left-middle") {
      return {
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 70,
      };
    }
    return {
      justifyContent: "flex-end",
      alignItems: "flex-start",
      paddingLeft: 70,
      paddingBottom: 260,
    };
  })();

  const baseFontSize = 124 * fontSizeRem;

  return (
    <AbsoluteFill style={{ ...positionStyle, padding: positionStyle.padding ?? 70 }}>
      <div
        style={{
          maxWidth: `${maxWidthPct}%`,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {smallLabel ? (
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
              textShadow: "0 2px 12px rgba(0,0,0,0.6)",
            }}
          >
            {smallLabel}
          </div>
        ) : null}

        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 800,
            color: COLORS.white,
            fontSize: baseFontSize,
            lineHeight: 1.05,
            letterSpacing: -1,
            textShadow: "0 4px 30px rgba(0,0,0,0.85), 0 2px 8px rgba(0,0,0,0.7)",
          }}
        >
          {segments.map((seg, i) => (
            <React.Fragment key={i}>
              {seg.newline ? <br /> : null}
              <span
                style={{
                  color: seg.highlight ? COLORS.yellow : COLORS.white,
                  whiteSpace: "pre-wrap",
                }}
              >
                {seg.text}
              </span>
            </React.Fragment>
          ))}
        </div>

        {smallLabelBelow ? (
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 600,
              color: COLORS.white,
              fontSize: 36,
              marginTop: 24,
              lineHeight: 1.3,
              textShadow: "0 2px 12px rgba(0,0,0,0.8)",
            }}
          >
            {smallLabelBelow}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
