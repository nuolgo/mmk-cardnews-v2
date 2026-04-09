# Card News Plan — Global K-Food Trend 2026

## Overview

- **Topic**: Global K-Food Trend 2026
- **Slides**: 3
- **Card Type**: Storytelling (data-driven narrative arc)
- **Output Language**: Korean (polite form)
- **Canvas**: 1080×1350 (portrait 4:5)

---

## Magazine Style: POPEYE

**Rationale**: K-food trend is a lifestyle + food + culture story — casual confidence, warm film feel, city energy. POPEYE's aesthetic matches the "anyone can enjoy this food" mass-culture appeal of K-food going global. Warm portrait film color science, breathing room, and a relaxed editorial look that mirrors how K-food is consumed (street food, casual dining, food vlogs).

**Palette**:
- Primary: `#1A1A1A` (film black)
- Background: `#F7F4EE` (warm white)
- Cream: `#E8E0D0`
- Muted: `#B5A89A`
- Accent: `#D4563A` (warm terracotta — food warmth)

**Typography**:
- Headline: DM Sans 700, ALL CAPS, letter-spacing 0.05em
- Body: Noto Sans KR 400

**Overlay**: Warm, gentle — never cold

---

## Card Layout Plan

| # | Part | Layout | Message | Image Art Direction |
|---|------|--------|---------|-------------------|
| 01 | Cover | FullBleed | K-Food가 세계를 바꾸고 있다 | Korean street food spread — tteokbokki, fried chicken, corn dog; warm market scene; upper 2/3 food, lower 1/3 dark for text |
| 02 | Body | Split (image top / text bottom) | 2025년 수출 $136억, 세계 1위 K-푸드는? | Korean fried chicken close-up, golden crispy texture; warm studio light; centered horizontally |
| 03 | Closing | FullBleed | 2035년 $215억 시장, K-푸드의 미래 | Aerial/top-down view of colorful Korean food spread on a table; warm golden hour light; centered composition |

---

## Per-Card Detail

### Card 01 — Cover
- **Part**: Cover
- **Layout**: FullBleed
- **Message**: K-Food가 세계를 바꾸고 있다
- **Sub**: 2026 글로벌 K-푸드 트렌드
- **Key stat**: 수출 $136억 달성 (2025)
- **Image**: Korean street food market scene — tteokbokki, Korean fried chicken, corn dogs, gimbap; warm bokeh; lively casual energy
- **Text zone**: Lower 35% fades dark for white text overlay
- **Overlay**: POPEYE cover (gentle)

### Card 02 — Body
- **Part**: Body
- **Layout**: Split (image top 55% / text bottom 45%)
- **Message**: 세계가 선택한 K-푸드 TOP 3
- **Body text**:
  - 🍗 치킨 — 글로벌 1위 (14% 점유)
  - 🍜 불닭라면 — 단일 품목 $15억 수출
  - 🌭 코리안 콘도그 — 영국·미국 70개 매장
- **Image**: Golden Korean fried chicken, crispy texture close-up; warm studio; centered
- **Text zone**: Top half (image), bottom half clean for text
- **Note**: Text in bottom half on cream/dark background

### Card 03 — Closing
- **Part**: Closing
- **Layout**: FullBleed
- **Message**: K-푸드의 미래
- **Sub**: 2035년 목표 $215억 시장
- **Body**: 중동 +37.9% · 유럽 +34.1% · Gen Z 72% 팬
- **Image**: Colorful Korean food table spread from above (flat-lay); vibrant, warm; rich variety of dishes
- **Text zone**: Lower 35% dark for text overlay
- **Overlay**: POPEYE content

---

## Color Palette

```
Primary text:    #1A1A1A
Background:      #F7F4EE
Accent:          #D4563A  (terracotta warmth)
Overlay dark:    rgba(0,0,0,0.45) → rgba(0,0,0,0.75)
White text:      #FFFFFF
Muted:           #B5A89A
```

---

## Image Prompts (for batch.json)

### card-01.png — Cover: Korean Street Food Market
```
Vibrant Korean street food market scene featuring tteokbokki in red sauce, golden Korean fried chicken, elongated corn dogs on skewers, and colorful gimbap rolls arranged casually on a food stall,
subject mass concentrated in upper two-thirds of frame,
lower 35% fades to darker warm tones suitable for white text overlay,
bottom area intentionally subdued for text legibility,
overcast diffused window light, soft even shadows, warm color temp 3200K,
slight lens flare acceptable, no visible studio setup,
feels like afternoon at a Korean street food market,
shot on 35mm lens, moderate depth of field, environmental context,
warm portrait film color science: shadows shift warm/amber, highlights stay neutral-warm,
global -15% saturation, no pure whites — all whites carry warm cream cast,
POPEYE magazine city boy aesthetic, Tokyo casual editorial, warm film feel,
relaxed candid energy but perfectly composed, warm neutral tones,
subject centered horizontally, avoid important elements at extreme left/right edges,
shot on film, analog grain texture, editorial photography quality,
no digital smoothing, no HDR, slightly desaturated, magazine scan feel,
no AI artifacts, natural imperfections.
DO NOT include any text, letters, words, numbers, watermarks, logos, or typography.
Pure visual only.
avoid: cold tones, studio flash, commercial advertising, perfect skin, oversaturated, HDR, stock photography feel, text overlays
```

### card-02.png — Body: Korean Fried Chicken Close-Up
```
Korean fried chicken close-up, multiple golden crispy pieces piled together, glistening glaze with visible texture, sesame seeds and chopped scallions as garnish,
subject fills upper 55% of frame,
lower 45% is clean negative space fading to warm dark tones,
overcast diffused window light, soft even shadows, warm color temp 3200K,
warmth emanates from the food itself,
shot on 50mm lens, natural human-eye perspective, honest rendering,
warm portrait film color science: shadows amber-warm, highlights cream-neutral,
global -15% saturation, no pure whites,
POPEYE magazine food photography aesthetic,
casual confidence, warm film, city boy sensibility, perfectly composed,
subject centered horizontally, avoid important elements at extreme left/right edges,
shot on film, analog grain texture, editorial photography quality,
no digital smoothing, no HDR, slightly desaturated, magazine scan feel,
no AI artifacts, natural imperfections.
DO NOT include any text, letters, words, numbers, watermarks, logos, or typography.
Pure visual only.
avoid: cold tones, commercial advertising food photography, oversaturated, HDR, stock photography, clinical lighting
```

### card-03.png — Closing: Korean Food Flat-Lay
```
Overhead flat-lay of a colorful Korean food spread on a warm wooden table, featuring multiple dishes including rice, side dishes (banchan), soup, and various colorful Korean foods arranged artfully,
directly overhead flat-lay, pure graphic quality, no perspective,
subject centered in frame with generous margins at edges,
overcast diffused warm studio light, soft even shadows,
shot on 35mm lens overhead, graphic composition,
warm portrait film color science: warm amber shadows, cream highlights,
global -20% saturation, earthy warm tones, no pure whites,
POPEYE magazine editorial food photography, Tokyo casual aesthetic,
relaxed abundant spread, warm generous energy,
subject centered horizontally, avoid important elements at extreme left/right edges,
shot on film, analog grain texture, editorial photography quality,
no digital smoothing, no HDR, slightly desaturated, magazine scan feel,
no AI artifacts, natural imperfections.
DO NOT include any text, letters, words, numbers, watermarks, logos, or typography.
Pure visual only.
avoid: cold tones, studio flash, commercial food advertising, oversaturated, HDR, modern clinical look
```
