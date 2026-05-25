# Pochakfarm Landing MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js landing page for Pochakfarm that explains the photo-to-pixel-sprite-to-farm loop, shows farm decorating, and collects prelaunch email signups.

**Architecture:** Use Next.js App Router with TypeScript and Tailwind CSS. Keep the landing UI as focused React components under `src/components/landing`, expose `POST /api/waitlist` as the only backend route, and keep all sprite/farm visuals as static local UI rather than a real AI generation flow.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, ESLint, App Router API routes.

---

## File Structure

- Create `package.json`: npm scripts and dependencies.
- Create `next.config.ts`: minimal Next.js configuration.
- Create `tsconfig.json`: TypeScript configuration for Next.js.
- Create `postcss.config.mjs`: Tailwind PostCSS setup.
- Create `eslint.config.mjs`: Next lint setup.
- Create `src/app/layout.tsx`: root metadata and global shell.
- Create `src/app/page.tsx`: landing page composition.
- Create `src/app/globals.css`: Tailwind import, design tokens, base page styles.
- Create `src/app/api/waitlist/route.ts`: email validation API.
- Create `src/components/landing/LandingNav.tsx`: logo, section links, CTA link.
- Create `src/components/landing/HeroSection.tsx`: headline, copy, hero CTA, transform preview.
- Create `src/components/landing/SpriteTransformPreview.tsx`: static photo-to-sprite-to-farm visual.
- Create `src/components/landing/HowItWorksSection.tsx`: three-step explanation.
- Create `src/components/landing/FarmPreviewSection.tsx`: tile farm and decorating feature preview.
- Create `src/components/landing/SignupSection.tsx`: client waitlist form.
- Create `src/components/landing/PixelDogSprite.tsx`: reusable CSS pixel sprite.

## Task 1: Scaffold Next.js App

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.mjs`
- Create: `eslint.config.mjs`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`

- [ ] **Step 1: Create package metadata and scripts**

Create `package.json`:

```json
{
  "name": "pochakfarm-landing",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint ."
  },
  "dependencies": {
    "@tailwindcss/postcss": "4.3.0",
    "next": "16.2.6",
    "react": "19.2.6",
    "react-dom": "19.2.6"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3.3.1",
    "@types/node": "^20.19.0",
    "@types/react": "^19.2.0",
    "@types/react-dom": "^19.2.0",
    "eslint": "^9.39.0",
    "eslint-config-next": "16.2.6",
    "tailwindcss": "4.3.0",
    "typescript": "^5.9.0"
  }
}
```

- [ ] **Step 2: Create config files**

Create `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `postcss.config.mjs`:

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

Create `eslint.config.mjs`:

```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

export default eslintConfig;
```

- [ ] **Step 3: Create base app files**

Create `src/app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "포착팜 | 찍은 동물이 픽셀 친구가 되는 농장",
  description:
    "동물 사진을 픽셀 스프라이트로 바꾸고 내 농장에 입주시켜 꾸미는 포착팜 출시 알림을 받아보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
```

Create `src/app/page.tsx`:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7fbef] text-[#223322]">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-6">
        <h1 className="text-4xl font-black">포착팜</h1>
      </div>
    </main>
  );
}
```

Create `src/app/globals.css`:

```css
@import "tailwindcss";

:root {
  --background: #f7fbef;
  --foreground: #223322;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

button,
input {
  font: inherit;
}
```

- [ ] **Step 4: Install dependencies**

Run:

```bash
npm install
```

Expected: `package-lock.json` is created and dependencies install successfully.

- [ ] **Step 5: Verify scaffold**

Run:

```bash
npm run build
```

Expected: Next.js production build completes successfully.

- [ ] **Step 6: Commit scaffold**

```bash
git add package.json package-lock.json next.config.ts tsconfig.json postcss.config.mjs eslint.config.mjs src/app/layout.tsx src/app/page.tsx src/app/globals.css
git commit -m "chore: scaffold Next.js landing app"
```

## Task 2: Build Static Landing Sections

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/landing/LandingNav.tsx`
- Create: `src/components/landing/HeroSection.tsx`
- Create: `src/components/landing/SpriteTransformPreview.tsx`
- Create: `src/components/landing/HowItWorksSection.tsx`
- Create: `src/components/landing/FarmPreviewSection.tsx`
- Create: `src/components/landing/PixelDogSprite.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create the reusable pixel sprite**

Create `src/components/landing/PixelDogSprite.tsx`:

```tsx
const pixels = [
  "",
  "",
  "cream",
  "cream",
  "",
  "",
  "cream",
  "cream",
  "",
  "",
  "",
  "cream",
  "shadow",
  "cream",
  "cream",
  "cream",
  "shadow",
  "cream",
  "cream",
  "",
  "cream",
  "cream",
  "cream",
  "eye",
  "cream",
  "cream",
  "eye",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "nose",
  "nose",
  "cream",
  "cream",
  "cream",
  "cream",
  "",
  "cream",
  "cream",
  "cream",
  "shadow",
  "shadow",
  "cream",
  "cream",
  "cream",
  "",
  "",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "",
  "",
  "",
  "shadow",
  "cream",
  "cream",
  "cream",
  "cream",
  "cream",
  "shadow",
  "",
  "",
  "cream",
  "cream",
  "shadow",
  "",
  "",
  "",
  "shadow",
  "cream",
  "cream",
  "",
  "",
  "brown",
  "",
  "",
  "",
  "",
  "",
  "brown",
  "",
  "",
];

const colorMap: Record<string, string> = {
  cream: "bg-[#fff4d7]",
  shadow: "bg-[#e6d5aa]",
  eye: "bg-[#1c1c1c]",
  nose: "bg-[#2d2520]",
  brown: "bg-[#6f5136]",
};

export function PixelDogSprite({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid grid-cols-10 grid-rows-9 gap-[2px] ${className}`}
      aria-label="사진에서 생성된 흰색 강아지 픽셀 스프라이트"
      role="img"
    >
      {pixels.map((pixel, index) => (
        <span
          // eslint-disable-next-line react/no-array-index-key
          key={index}
          className={pixel ? colorMap[pixel] : "bg-transparent"}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create transform preview**

Create `src/components/landing/SpriteTransformPreview.tsx`:

```tsx
import { PixelDogSprite } from "./PixelDogSprite";

export function SpriteTransformPreview() {
  return (
    <div className="rounded-[8px] border border-[#d9e8c8] bg-white p-4 shadow-xl shadow-[#3c5f2b]/10">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
        <PreviewCard label="REAL PHOTO">
          <div className="relative h-28 overflow-hidden rounded-[6px] bg-[#b78952]">
            <div className="absolute bottom-5 left-7 h-16 w-24 rounded-[45%] bg-[#f2ead0] shadow-[24px_-16px_0_#f6f0dc]" />
            <div className="absolute right-9 top-8 h-12 w-12 rounded-full bg-[#f8f1dd]" />
            <div className="absolute right-12 top-12 h-2 w-2 rounded-full bg-[#181818]" />
            <div className="absolute right-6 top-5 h-14 w-8 rounded-full bg-[#f5edd9]" />
            <div className="absolute left-5 top-7 h-11 w-11 rounded-full bg-[#f7f0dd]" />
          </div>
        </PreviewCard>
        <Arrow />
        <PreviewCard label="PIXEL SPRITE">
          <div className="flex h-28 items-center justify-center rounded-[6px] bg-[#dcefd0]">
            <PixelDogSprite className="h-20 w-20" />
          </div>
        </PreviewCard>
        <Arrow />
        <PreviewCard label="FARM ARRIVAL">
          <div className="relative h-28 overflow-hidden rounded-[6px] bg-[#8bc34a] bg-[linear-gradient(#72a93a_1px,transparent_1px),linear-gradient(90deg,#72a93a_1px,transparent_1px)] bg-[size:28px_28px]">
            <PixelDogSprite className="absolute bottom-5 left-8 h-16 w-16" />
            <span className="absolute right-6 top-5 text-xl" aria-hidden>
              ☀
            </span>
            <span className="absolute bottom-4 right-8 text-xl" aria-hidden>
              🌼
            </span>
          </div>
        </PreviewCard>
      </div>
    </div>
  );
}

function PreviewCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[8px] bg-[#f9fbf5] p-2">
      {children}
      <p className="mt-2 text-[11px] font-black tracking-[0.08em] text-[#5b6b4c]">
        {label}
      </p>
    </div>
  );
}

function Arrow() {
  return (
    <div className="hidden text-2xl font-black text-[#4f8d45] sm:block" aria-hidden>
      →
    </div>
  );
}
```

- [ ] **Step 3: Create nav and hero**

Create `src/components/landing/LandingNav.tsx`:

```tsx
export function LandingNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#d9e8c8]/80 bg-[#f7fbef]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a className="text-lg font-black text-[#20351f]" href="#top">
          포착팜
        </a>
        <div className="hidden items-center gap-6 text-sm font-bold text-[#52624d] sm:flex">
          <a href="#how">변환 과정</a>
          <a href="#farm">농장 꾸미기</a>
        </div>
        <a
          className="rounded-[8px] bg-[#2f7d45] px-4 py-2 text-sm font-black text-white"
          href="#signup"
        >
          출시 알림 받기
        </a>
      </nav>
    </header>
  );
}
```

Create `src/components/landing/HeroSection.tsx`:

```tsx
import { SpriteTransformPreview } from "./SpriteTransformPreview";

export function HeroSection() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
      <div>
        <p className="text-sm font-black text-[#4f8d45]">사진 기반 픽셀 농장 MVP</p>
        <h1 className="mt-4 text-4xl font-black leading-[1.08] text-[#20351f] sm:text-5xl lg:text-6xl">
          찍은 동물이 픽셀 친구가 되어 내 농장에 들어와요
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-[#52624d] sm:text-lg">
          동물 사진을 올리면 특징을 살린 픽셀 스프라이트로 바뀌고,
          내 농장에 입주합니다. 모은 친구들을 배치하고 장식하며 나만의
          작은 농장을 키워보세요.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            className="rounded-[8px] bg-[#2f7d45] px-5 py-3 text-sm font-black text-white"
            href="#signup"
          >
            출시 알림 받기
          </a>
          <a
            className="rounded-[8px] border border-[#c7d9b8] bg-white px-5 py-3 text-sm font-black text-[#2f4a2d]"
            href="#how"
          >
            변환 과정 보기
          </a>
        </div>
      </div>
      <SpriteTransformPreview />
    </section>
  );
}
```

- [ ] **Step 4: Create how-it-works and farm preview**

Create `src/components/landing/HowItWorksSection.tsx`:

```tsx
const steps = [
  {
    title: "동물 사진 촬영/업로드",
    body: "현실에서 만난 동물을 사진으로 남깁니다.",
  },
  {
    title: "픽셀 스프라이트 생성",
    body: "사진의 동물 특징을 살려 농장에 어울리는 픽셀 친구로 변환합니다.",
  },
  {
    title: "내 농장에 입주",
    body: "생성된 스프라이트가 농장에 들어오고 꾸미기 대상으로 사용할 수 있습니다.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how" className="bg-white px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-black text-[#4f8d45]">HOW IT WORKS</p>
        <h2 className="mt-3 text-3xl font-black text-[#20351f] sm:text-4xl">
          사진 한 장이 농장 친구가 되는 과정
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="rounded-[8px] border border-[#e3ead9] bg-[#fbfdf7] p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#ffcf62] text-sm font-black text-[#30291e]">
                {index + 1}
              </div>
              <h3 className="mt-5 text-xl font-black text-[#20351f]">{step.title}</h3>
              <p className="mt-3 leading-7 text-[#5b6b55]">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

Create `src/components/landing/FarmPreviewSection.tsx`:

```tsx
import { PixelDogSprite } from "./PixelDogSprite";

export function FarmPreviewSection() {
  return (
    <section id="farm" className="px-5 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-[#6fa43a] bg-[#8bc34a] bg-[linear-gradient(#72a93a_1px,transparent_1px),linear-gradient(90deg,#72a93a_1px,transparent_1px)] bg-[size:48px_48px] p-5 shadow-xl shadow-[#3c5f2b]/10">
            <PixelDogSprite className="absolute bottom-[24%] left-[24%] h-20 w-20 sm:h-24 sm:w-24" />
            <span className="absolute left-[12%] top-[16%] text-3xl" aria-hidden>
              🌳
            </span>
            <span className="absolute right-[18%] top-[20%] text-3xl" aria-hidden>
              🏠
            </span>
            <span className="absolute bottom-[18%] right-[24%] text-2xl" aria-hidden>
              🌼
            </span>
            <span className="absolute bottom-[38%] right-[12%] text-2xl" aria-hidden>
              🪵
            </span>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-black text-[#4f8d45]">FARM DECORATING</p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[#20351f] sm:text-4xl">
            입주한 동물을 배치하고 농장을 꾸며요
          </h2>
          <p className="mt-5 leading-7 text-[#52624d]">
            생성된 픽셀 친구는 농장에 놓을 수 있는 캐릭터가 됩니다. 잔디 타일,
            나무, 꽃, 집 같은 오브젝트와 함께 배치하며 농장을 내 취향대로
            성장시킬 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Compose page and polish globals**

Modify `src/app/page.tsx`:

```tsx
import { FarmPreviewSection } from "@/components/landing/FarmPreviewSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { LandingNav } from "@/components/landing/LandingNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7fbef] text-[#223322]">
      <LandingNav />
      <HeroSection />
      <HowItWorksSection />
      <FarmPreviewSection />
    </main>
  );
}
```

Modify `src/app/globals.css`:

```css
@import "tailwindcss";

:root {
  --background: #f7fbef;
  --foreground: #223322;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

button,
input {
  font: inherit;
}

a {
  text-decoration: none;
}
```

- [ ] **Step 6: Verify static UI compiles**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 7: Commit static landing**

```bash
git add src/app/page.tsx src/app/globals.css src/components/landing
git commit -m "feat: add Pochakfarm landing sections"
```

## Task 3: Add Waitlist API And Form

**Files:**
- Create: `src/app/api/waitlist/route.ts`
- Create: `src/components/landing/SignupSection.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Add waitlist API route**

Create `src/app/api/waitlist/route.ts`:

```ts
import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "요청 형식이 올바르지 않습니다." }, { status: 400 });
  }

  const email =
    typeof body === "object" &&
    body !== null &&
    "email" in body &&
    typeof body.email === "string"
      ? body.email.trim()
      : "";

  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: "올바른 이메일을 입력해 주세요." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
```

- [ ] **Step 2: Add signup form component**

Create `src/components/landing/SignupSection.tsx`:

```tsx
"use client";

import { FormEvent, useState } from "react";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubmitState = "idle" | "submitting" | "success" | "error";

export function SignupSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setSubmitState("error");
      setMessage("출시 알림을 받을 이메일을 입력해 주세요.");
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setSubmitState("error");
      setMessage("올바른 이메일 형식으로 입력해 주세요.");
      return;
    }

    setSubmitState("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        setSubmitState("error");
        setMessage(result.error ?? "잠시 후 다시 시도해 주세요.");
        return;
      }

      setSubmitState("success");
      setMessage("출시 소식을 가장 먼저 알려드릴게요.");
    } catch {
      setSubmitState("error");
      setMessage("네트워크 상태를 확인하고 다시 시도해 주세요.");
    }
  }

  return (
    <section id="signup" className="bg-[#20351f] px-5 py-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="text-sm font-black text-[#ffcf62]">WAITLIST</p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
            포착팜 출시 소식을 받아보세요
          </h2>
          <p className="mt-4 leading-7 text-[#dbe8d1]">
            사진 속 동물이 픽셀 친구가 되어 농장에 입주하는 첫 MVP를 준비하고
            있습니다.
          </p>
        </div>
        <form className="rounded-[8px] bg-white p-4 text-[#20351f] shadow-xl" onSubmit={handleSubmit}>
          <label className="text-sm font-black" htmlFor="email">
            이메일
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              className="min-h-12 flex-1 rounded-[8px] border border-[#cbd8be] px-4 outline-none focus:border-[#2f7d45]"
              id="email"
              inputMode="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              type="email"
              value={email}
            />
            <button
              className="min-h-12 rounded-[8px] bg-[#2f7d45] px-5 font-black text-white disabled:cursor-not-allowed disabled:bg-[#8aa78f]"
              disabled={submitState === "submitting" || submitState === "success"}
              type="submit"
            >
              {submitState === "submitting" ? "신청 중" : "알림 신청"}
            </button>
          </div>
          {message ? (
            <p
              className={`mt-3 text-sm font-bold ${
                submitState === "success" ? "text-[#2f7d45]" : "text-[#b3261e]"
              }`}
              role="status"
            >
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add signup section to page**

Modify `src/app/page.tsx`:

```tsx
import { FarmPreviewSection } from "@/components/landing/FarmPreviewSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { LandingNav } from "@/components/landing/LandingNav";
import { SignupSection } from "@/components/landing/SignupSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7fbef] text-[#223322]">
      <LandingNav />
      <HeroSection />
      <HowItWorksSection />
      <FarmPreviewSection />
      <SignupSection />
    </main>
  );
}
```

- [ ] **Step 4: Verify API validation manually**

Run the dev server:

```bash
npm run dev
```

In a second terminal, run:

```bash
curl -i -X POST http://localhost:3000/api/waitlist \
  -H 'Content-Type: application/json' \
  -d '{"email":"bad"}'
```

Expected: HTTP `400` with JSON error.

Then run:

```bash
curl -i -X POST http://localhost:3000/api/waitlist \
  -H 'Content-Type: application/json' \
  -d '{"email":"user@example.com"}'
```

Expected: HTTP `200` with `{"ok":true}`.

- [ ] **Step 5: Verify build**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 6: Commit waitlist form**

```bash
git add src/app/api/waitlist/route.ts src/components/landing/SignupSection.tsx src/app/page.tsx
git commit -m "feat: add waitlist signup flow"
```

## Task 4: Browser QA And Final Polish

**Files:**
- Modify only files with issues found during QA.

- [ ] **Step 1: Start local dev server**

Run:

```bash
npm run dev
```

Expected: local app runs at `http://localhost:3000`. If port `3000` is occupied, use the alternate URL printed by Next.js.

- [ ] **Step 2: Desktop visual QA**

Open the local URL in the browser. Verify:

- Hero headline fits without overlap.
- Transform preview reads as `photo → sprite → farm`.
- Sprite preview does not look like a mosaic filter.
- CTA links scroll to the correct sections.

- [ ] **Step 3: Mobile visual QA**

Use browser responsive sizing around `390px` width. Verify:

- Nav does not overflow.
- Hero CTA is reachable quickly.
- Transform preview cards stack cleanly.
- Signup form input and button do not overlap.

- [ ] **Step 4: Form behavior QA**

In browser:

1. Submit empty form.
2. Submit `bad`.
3. Submit `user@example.com`.

Expected:

- Empty form shows Korean inline validation.
- Invalid email shows Korean inline validation.
- Valid email shows success message and disables repeated submission.

- [ ] **Step 5: Run final verification**

Run:

```bash
npm run lint
npm run build
```

Expected: both commands pass.

- [ ] **Step 6: Commit polish if any files changed**

If QA required edits in `src/app/page.tsx`, `src/app/globals.css`, `src/app/api/waitlist/route.ts`, or `src/components/landing/*`, stage the changed files explicitly. Example:

```bash
git add src/app/page.tsx src/app/globals.css src/app/api/waitlist/route.ts src/components/landing
git commit -m "fix: polish landing page QA issues"
```

If QA required no edits, do not create an empty commit.

## Self-Review

- Spec coverage: Hero, transform-first hierarchy, farm decorating, waitlist CTA, API validation, error states, and browser verification are covered.
- Placeholder scan: no `TBD`, `TODO`, or unspecified implementation steps remain.
- Type consistency: component names and imports match the files defined in the plan.
