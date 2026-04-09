import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const STAT_IN = 40;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 6, TITLE_IN + 6], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const statOpacity = interpolate(frame, [STAT_IN, STAT_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image */}
      <Img
        src={staticFile("card-03.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />

      {/* POPEYE closing overlay */}
      <div style={{ position: "absolute", inset: 0, background: POPEYE.overlay.closing }} />

      {/* Text content — bottom area */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: 72,
          right: 72,
        }}
      >
        {/* Tag */}
        <div
          style={{
            fontSize: 30,
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontWeight: 400,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: "#D4563A",
            marginBottom: 20,
            opacity: tagOpacity,
          }}
        >
          The Future
        </div>

        {/* Main title */}
        <h2
          style={{
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontSize: 68,
            fontWeight: POPEYE.typography.headline.fontWeight,
            letterSpacing: POPEYE.typography.headline.letterSpacing,
            textTransform: POPEYE.typography.headline.textTransform,
            color: "#FAFAFA",
            lineHeight: 1.1,
            margin: 0,
            marginBottom: 24,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          지금이
          <br />
          K-Food의
          <br />
          시대
        </h2>

        {/* Body */}
        <p
          style={{
            fontFamily: POPEYE.typography.body.fontFamily,
            fontWeight: POPEYE.typography.body.fontWeight,
            fontSize: 36,
            color: "rgba(250,250,250,0.85)",
            lineHeight: 1.55,
            margin: 0,
            marginBottom: 20,
            opacity: bodyOpacity,
          }}
        >
          Gen Z가 선택한 맛.<br />이제 전 세계가 따라온다.
        </p>

        {/* Stat callout */}
        <div
          style={{
            fontSize: 32,
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontWeight: 700,
            color: "#D4563A",
            letterSpacing: "0.05em",
            opacity: statOpacity,
          }}
        >
          2035 목표: $21.5B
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
          color: "rgba(255,255,255,0.4)",
        }}
      >
        3 / 3
      </div>
    </AbsoluteFill>
  );
};
