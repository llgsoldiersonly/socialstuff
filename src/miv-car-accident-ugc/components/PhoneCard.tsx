import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../tokens";

const FONT_FAMILY = "Inter, system-ui, -apple-system, sans-serif";

const Check: React.FC = () => (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11" fill={COLORS.green} />
    <path
      d="M7 12.5L10.5 16L17 9"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PhoneCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = interpolate(frame, [fps * 0.2, fps * 0.85], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateX = interpolate(slideIn, [0, 1], [120, 0]);
  const rotate = interpolate(slideIn, [0, 1], [-3, -2]);
  const opacity = slideIn;

  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 1.2) * 0.012;

  const reveal = (delaySec: number) =>
    interpolate(
      frame,
      [fps * (0.4 + delaySec), fps * (0.7 + delaySec)],
      [0, 1],
      {
        easing: Easing.bezier(0.16, 1, 0.3, 1),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      },
    );

  return (
    <div
      style={{
        position: "absolute",
        right: 60,
        top: "50%",
        transform: `translate(${translateX}px, -50%) rotate(${rotate}deg)`,
        opacity,
        width: 520,
        borderRadius: 56,
        backgroundColor: COLORS.cardBg,
        border: `2px solid ${COLORS.cardBorder}`,
        padding: "44px 36px",
        boxShadow:
          "0 30px 80px rgba(0,0,0,0.6), 0 8px 24px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)",
        fontFamily: FONT_FAMILY,
      }}
    >
      <div style={{ opacity: reveal(0.0) }}>
        <div
          style={{
            color: COLORS.white,
            fontSize: 30,
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: 14,
          }}
        >
          Your Estimated
          <br />
          Payout Range
        </div>
      </div>

      <div
        style={{
          opacity: reveal(0.15),
          transform: `scale(${pulse})`,
          color: COLORS.green,
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.0,
          letterSpacing: -1,
          marginBottom: 8,
        }}
      >
        $28,750
      </div>
      <div
        style={{
          opacity: reveal(0.2),
          color: COLORS.green,
          fontWeight: 700,
          fontSize: 40,
          marginBottom: 30,
        }}
      >
        – $42,300
      </div>

      <div
        style={{
          opacity: reveal(0.3),
          color: COLORS.cardMuted,
          fontWeight: 600,
          fontSize: 22,
          marginBottom: 18,
        }}
      >
        Similar Accidents
        <br />
        Recent Payouts
      </div>

      {[
        { label: "Back Injury", delay: 0.4 },
        { label: "Neck Strain", delay: 0.5 },
        { label: "Vehicle Damage", delay: 0.6 },
      ].map((row) => (
        <div
          key={row.label}
          style={{
            opacity: reveal(row.delay),
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 14,
            color: COLORS.white,
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          <Check />
          <span>{row.label}</span>
        </div>
      ))}

      <div
        style={{
          opacity: reveal(0.75),
          marginTop: 28,
          backgroundColor: COLORS.green,
          color: COLORS.white,
          textAlign: "center",
          padding: "20px 16px",
          borderRadius: 18,
          fontWeight: 700,
          fontSize: 26,
          boxShadow: `0 10px 24px ${COLORS.green}40`,
        }}
      >
        See My Case Value
      </div>
    </div>
  );
};
