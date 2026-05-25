# Pochakfarm Landing MVP Design

## Context

Pochakfarm is a healing farm service where a user captures or uploads an animal photo, the animal is reinterpreted as a pixel sprite, and that sprite moves into the user's farm. MVP1 includes both the photo-to-sprite flow and farm decorating. The landing page should explain this loop clearly and collect prelaunch interest.

The current workspace is an empty Next.js target directory with Git initialized but no commits. The provided project document describes the broader service as an AI/SW Maestro project by team `소마고치`, but this landing MVP is intentionally scoped to the first user-facing promise.

## Goal

Build a Next.js single-page landing page that communicates:

> 찍은 동물이 픽셀 친구가 되어 내 농장에 들어와요.

The primary call to action is `출시 알림 받기`.

## Non-Goals

- Do not build the full authenticated app in this landing MVP.
- Do not connect a production waitlist database yet.
- Do not implement the real AI sprite generation pipeline inside the landing page.
- Do not lead with broad exploration, community, goods, or donation features.

## Recommended Direction

Use a "transform first, decorating second" hierarchy:

1. Show the differentiating loop first: animal photo to pixel sprite to farm resident.
2. Then show farm decorating as the expanded MVP play loop.
3. End with a prelaunch notification form.

This keeps the first impression focused on the unique mechanic while still making it clear that farm decorating is part of MVP1.

## Page Structure

### Hero

The hero should include:

- Brand: `포착팜`
- Headline: `찍은 동물이 픽셀 친구가 되어 내 농장에 들어와요`
- Supporting copy explaining that a real animal photo becomes a farm-ready pixel sprite.
- Primary CTA: `출시 알림 받기`
- Secondary anchor: `변환 과정 보기`
- Visual: `실제 사진 → 픽셀 스프라이트 → 농장 입주`

The visual must avoid implying a simple mosaic filter. It should show the source animal being reinterpreted into a clean pixel sprite suitable for a farm tile.

### How It Works

Three steps:

1. `동물 사진 촬영/업로드`
2. `동물 특징 기반 픽셀 스프라이트 생성`
3. `내 농장에 입주`

The copy should use "스프라이트화" or "픽셀 친구로 변환" rather than only "픽셀화", because the intended behavior is character generation rather than image pixelation.

### Farm Decorating

Show a pixel farm preview with:

- Grass tile grid
- Pixel animal sprite
- Placeable decorations such as trees, flowers, fences, or a small house
- Short copy explaining that users can place animals and decorate their farm

This section should make farm decorating feel like a real MVP feature, not a future idea.

### Waitlist CTA

Collect a user's email for prelaunch notification.

Fields and states:

- Email input
- Submit button
- Inline validation error for empty or invalid email
- Loading state while submitting
- Success state after submission
- Generic failure state if the API request fails

## Components

Use small, focused components:

- `LandingNav`: logo, section anchors, CTA anchor
- `HeroSection`: headline, supporting copy, CTA, hero preview
- `SpriteTransformPreview`: photo card, sprite card, farm arrival card
- `HowItWorksSection`: three-step explanation
- `FarmPreviewSection`: tile-based farm preview and decorating message
- `SignupSection`: waitlist form and submission states

Components should be understandable from their names and props. Avoid shared abstractions until duplication becomes real.

## Data Flow

The waitlist form runs on the client:

1. User enters email.
2. Client validates non-empty value and basic email format.
3. Client sends `POST /api/waitlist` with `{ email }`.
4. API route validates email again.
5. API route returns `400` for invalid email and `200` for accepted submissions.
6. UI shows success or failure state.

For this landing MVP, the API returns success without persistent storage and logs nothing sensitive. The route boundary keeps a single integration point for a future waitlist store such as Supabase, Google Sheets, or a database.

## Visual Direction

The visual tone should be warm, playful, and farm-like, but still clean enough for an AI/SW Maestro project page. Use a restrained palette based on fresh greens, warm off-white, soft yellow, and dark readable text. Avoid a one-color green-only interface by balancing farm greens with neutral surfaces and warm accents.

Use pixel-style visual elements where they communicate the product:

- Pixel animal sprite
- Tile grid farm preview
- Small farm decorations

Do not use purely decorative gradient blobs or unrelated illustration. The first viewport should immediately signal the actual product behavior.

## Error Handling

Waitlist form behavior:

- Empty input: show an inline message asking for email.
- Invalid email: show an inline message asking for a valid email.
- Submit in progress: disable the button and show submitting state.
- API `400`: show validation error.
- Other API failure: show a short retry message.
- Success: replace or supplement the form with a confirmation message.

## Technical Direction

Use Next.js App Router with TypeScript and Tailwind CSS. Keep the landing page in the app root route and implement the waitlist endpoint as an App Router API route.

The landing page uses static UI previews for the sprite generation and farm decorating loop. The actual product MVP will implement the interactive photo upload, sprite generation, farm entry, and farm decorating flows outside this landing page.

## Testing And Verification

Run:

- `npm run lint`
- `npm run build`

Verify in browser:

- Desktop and mobile layouts
- Hero text does not overlap visual preview
- CTA is visible in the first viewport on desktop and reachable without excessive scrolling on mobile
- Waitlist validation states work
- Submit loading and success states work
- Pixel sprite visual reads as a generated farm character, not a photo filter

## Implementation Boundaries

- Implement the landing page as a single public route.
- Implement the sprite preview as local UI/CSS for MVP speed.
- Implement only the waitlist API route for backend behavior in this landing MVP.
- Do not add authentication, persistent waitlist storage, real image upload, or real AI generation in the landing page implementation.
