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
  const STAT_IN = 36;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const statOpacity = interpolate(frame, [STAT_IN, STAT_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const stats = [
    { region: "중동", growth: "+37.9%", note: "가장 빠른 성장" },
    { region: "유럽", growth: "+34.1%", note: "주류 시장 진입" },
    { region: "미국", growth: "$18억", note: "최대 수입국" },
  ];

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Background image — full bleed */}
      <AbsoluteFill style={{ opacity: bgOpacity }}>
        <Img
          src={staticFile("card-03.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* POPEYE closing overlay — gentle top, heavier bottom */}
      <AbsoluteFill
        style={{
          background: POPEYE.overlay.closing,
        }}
      />

      {/* Dark gradient for bottom text zone */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.78) 100%)",
        }}
      />

      {/* Top label */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 72,
          fontSize: 30,
          fontWeight: 400,
          letterSpacing: "0.12em",
          textTransform: "uppercase" as const,
          color: "rgba(255,255,255,0.6)",
          fontFamily: "'DM Sans', sans-serif",
          opacity: titleOpacity,
        }}
      >
        Future Outlook
      </div>

      {/* Main content — bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 108,
          left: 72,
          right: 72,
        }}
      >
        {/* Big projection number */}
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 96,
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            color: "#D4563A",
            marginBottom: 8,
            opacity: titleOpacity,
          }}
        >
          $215억
        </div>

        {/* Headline */}
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 52,
            lineHeight: 1.15,
            letterSpacing: "0.02em",
            textTransform: "uppercase" as const,
            color: "#FFFFFF",
            marginBottom: 32,
            opacity: titleOpacity,
          }}
        >
          K-FOOD의 미래<br />2035년 목표
        </div>

        {/* Regional stats */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginBottom: 32,
            opacity: bodyOpacity,
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.region}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 700,
                  fontSize: 34,
                  color: "#FFFFFF",
                  minWidth: 60,
                }}
              >
                {stat.region}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 36,
                  color: "#D4563A",
                  minWidth: 90,
                }}
              >
                {stat.growth}
              </div>
              <div
                style={{
                  fontFamily: "'Noto Sans KR', sans-serif",
                  fontWeight: 400,
                  fontSize: 30,
                  color: "rgba(255,255,255,0.55)",
                }}
              >
                {stat.note}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div
          style={{
            fontFamily: "'Noto Sans KR', sans-serif",
            fontWeight: 400,
            fontSize: 32,
            color: "rgba(255,255,255,0.52)",
            lineHeight: 1.5,
            opacity: statOpacity,
          }}
        >
          Gen Z 72% · 넷플릭스 · 틱톡이 이끄는<br />K-푸드 세계화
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
        3 / 3
      </div>
    </AbsoluteFill>
  );
};
