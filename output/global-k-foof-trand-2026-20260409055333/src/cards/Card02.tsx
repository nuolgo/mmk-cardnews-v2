import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

// Split layout: image top 55% / text bottom 45%
export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const items = [
    { rank: "01", food: "치킨", detail: "글로벌 선호도 1위 · 14% 점유" },
    { rank: "02", food: "불닭 라면", detail: "단일 품목 수출 $15억 돌파" },
    { rank: "03", food: "코리안 콘도그", detail: "영국·미국 70개+ 매장 운영 중" },
  ];

  return (
    <AbsoluteFill style={{ opacity: fadeOut, background: POPEYE.colors.background }}>
      {/* Image — top 55% */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "55%",
          overflow: "hidden",
          opacity: bgOpacity,
        }}
      >
        <Img
          src={staticFile("card-02.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* Warm overlay on image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: POPEYE.overlay.content,
          }}
        />
      </div>

      {/* Text area — bottom 45% */}
      <div
        style={{
          position: "absolute",
          top: "55%",
          left: 0,
          right: 0,
          bottom: 0,
          background: POPEYE.colors.background,
          padding: "48px 72px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Section label */}
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: 30,
            letterSpacing: "0.14em",
            textTransform: "uppercase" as const,
            color: "#D4563A",
            marginBottom: 24,
            opacity: titleOpacity,
          }}
        >
          세계가 선택한 K-Food
        </div>

        {/* Headline */}
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: 52,
            lineHeight: 1.1,
            letterSpacing: "0.02em",
            textTransform: "uppercase" as const,
            color: POPEYE.colors.primary,
            marginBottom: 36,
            opacity: titleOpacity,
          }}
        >
          TOP 3<br />K-FOOD
        </div>

        {/* Ranked items */}
        <div style={{ opacity: bodyOpacity, display: "flex", flexDirection: "column", gap: 20 }}>
          {items.map((item) => (
            <div
              key={item.rank}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 30,
                  color: "#D4563A",
                  lineHeight: 1.3,
                  minWidth: 36,
                }}
              >
                {item.rank}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Noto Sans KR', sans-serif",
                    fontWeight: 700,
                    fontSize: 36,
                    color: POPEYE.colors.primary,
                    lineHeight: 1.2,
                  }}
                >
                  {item.food}
                </div>
                <div
                  style={{
                    fontFamily: "'Noto Sans KR', sans-serif",
                    fontWeight: 400,
                    fontSize: 30,
                    color: POPEYE.colors.muted,
                    lineHeight: 1.4,
                    marginTop: 4,
                  }}
                >
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Page number — in text area */}
        <div
          style={{
            position: "absolute",
            bottom: 28,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 28,
            fontWeight: 300,
            letterSpacing: 3,
            color: "rgba(0,0,0,0.25)",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          2 / 3
        </div>
      </div>
    </AbsoluteFill>
  );
};
