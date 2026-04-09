import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const ITEM_IN = 36;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item1Opacity = interpolate(frame, [ITEM_IN, ITEM_IN + 9], [0, 1], { extrapolateRight: "clamp" });
  const item2Opacity = interpolate(frame, [ITEM_IN + 9, ITEM_IN + 18], [0, 1], { extrapolateRight: "clamp" });
  const item3Opacity = interpolate(frame, [ITEM_IN + 18, ITEM_IN + 27], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      {/* Image top — 55% */}
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-02.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div style={{ position: "absolute", inset: 0, background: POPEYE.overlay.content }} />
      </div>

      {/* Text bottom — 45% */}
      <div
        style={{
          width: "100%",
          height: "45%",
          background: POPEYE.colors.background,
          padding: "44px 72px 0 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          position: "relative",
        }}
      >
        {/* Section label */}
        <div
          style={{
            fontSize: 30,
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontWeight: 400,
            letterSpacing: "0.12em",
            textTransform: "uppercase" as const,
            color: POPEYE.colors.muted,
            marginBottom: 16,
            opacity: titleOpacity,
          }}
        >
          Key Trends
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontSize: 48,
            fontWeight: POPEYE.typography.headline.fontWeight,
            letterSpacing: POPEYE.typography.headline.letterSpacing,
            textTransform: POPEYE.typography.headline.textTransform,
            color: POPEYE.colors.primary,
            lineHeight: 1.1,
            margin: 0,
            marginBottom: 28,
            opacity: titleOpacity,
          }}
        >
          세 가지 변화
        </h2>

        {/* Trend items */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, opacity: bodyOpacity }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, opacity: item1Opacity }}>
            <span style={{ fontSize: 30, color: "#D4563A", fontWeight: 700, minWidth: 32, lineHeight: 1.4 }}>01</span>
            <p style={{ fontFamily: POPEYE.typography.body.fontFamily, fontSize: 34, color: POPEYE.colors.primary, lineHeight: 1.4, margin: 0 }}>
              라면 수출 <span style={{ color: "#D4563A", fontWeight: 700 }}>15억 달러</span> 돌파
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, opacity: item2Opacity }}>
            <span style={{ fontSize: 30, color: "#D4563A", fontWeight: 700, minWidth: 32, lineHeight: 1.4 }}>02</span>
            <p style={{ fontFamily: POPEYE.typography.body.fontFamily, fontSize: 34, color: POPEYE.colors.primary, lineHeight: 1.4, margin: 0 }}>
              넷플릭스가 식당 예약을 <span style={{ color: "#D4563A", fontWeight: 700 }}>303%</span> 늘렸다
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16, opacity: item3Opacity }}>
            <span style={{ fontSize: 30, color: "#D4563A", fontWeight: 700, minWidth: 32, lineHeight: 1.4 }}>03</span>
            <p style={{ fontFamily: POPEYE.typography.body.fontFamily, fontSize: 34, color: POPEYE.colors.primary, lineHeight: 1.4, margin: 0 }}>
              고추장이 세계의 팬트리로 들어갔다
            </p>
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
            color: "rgba(0,0,0,0.3)",
          }}
        >
          2 / 3
        </div>
      </div>
    </AbsoluteFill>
  );
};
