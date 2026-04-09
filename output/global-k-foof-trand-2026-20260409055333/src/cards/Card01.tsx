import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card01: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image — full bleed */}
      <AbsoluteFill style={{ opacity: bgOpacity }}>
        <Img
          src={staticFile("card-01.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* POPEYE cover overlay — warm, gentle */}
      <AbsoluteFill
        style={{
          background: POPEYE.overlay.cover,
        }}
      />

      {/* Extra dark gradient at bottom for text legibility */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to bottom, transparent 48%, rgba(0,0,0,0.72) 100%)",
        }}
      />

      {/* Tag — top left */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 72,
          fontSize: 32,
          fontWeight: 400,
          letterSpacing: "0.12em",
          textTransform: "uppercase" as const,
          color: "#D4563A",
          fontFamily: "'DM Sans', sans-serif",
          opacity: titleOpacity,
        }}
      >
        K-Food Trend 2026
      </div>

      {/* Main content — bottom area */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 72,
          right: 72,
        }}
      >
        {/* Main headline */}
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            letterSpacing: "0.03em",
            textTransform: "uppercase" as const,
            fontSize: 88,
            lineHeight: 1.05,
            color: "#FFFFFF",
            marginBottom: 28,
            opacity: titleOpacity,
          }}
        >
          K-FOOD가<br />세계를<br />바꾸고 있다
        </div>

        {/* Key stat */}
        <div
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 400,
            fontSize: 36,
            lineHeight: 1.5,
            color: "rgba(255,255,255,0.82)",
            marginBottom: 12,
            opacity: bodyOpacity,
          }}
        >
          2025년 수출 <span style={{ color: "#D4563A", fontWeight: 700 }}>$136억</span> 달성
        </div>

        <div
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 400,
            fontSize: 32,
            color: "rgba(255,255,255,0.52)",
            opacity: bodyOpacity,
          }}
        >
          목표: 2026년 $160억
        </div>
      </div>

      {/* Page number */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.38)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        1 / 3
      </div>
    </AbsoluteFill>
  );
};
