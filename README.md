# Rouche

Rouche is an Expo + React Native app designed for urban transport in Nigerian cities (e.g., Abuja). It helps newcomers and visitors navigate informal transport systems like “along” cabs, minibuses, kekes, and motorbikes by suggesting multi‑hop routes with estimated time and crowdsourced fare ranges. After a trip, users are prompted to confirm or submit what they paid, improving pricing accuracy for the community. It also surfaces nearby “nice places” (food, markets, attractions) to explore.

This repo currently contains the app shell (onboarding, auth, and tabs) and a reusable UI system. The transport logic and data layer described below are next to be implemented.

## Problem & Approach

- Problem: Nigerian city transit is largely informal, with fragmented legs and variable fares; newcomers struggle to find routes and fair prices when no single ride goes end‑to‑end.
- Approach: Suggest multi‑hop routes using locally common modes, display time + fare ranges per segment, and collect post‑trip fare submissions to refine ranges over time.

## Core User Value

- Clear steps from origin → junction/stop → segment changes → destination
- Realistic fare ranges based on community input (time‑of‑day and route variations)
- Confidence indicators based on volume and recency of submissions
- “Nice places near you” suggestions to explore the city easily

## Features

- Onboarding with progress ring and swipeable slides (`app/onboarding.tsx`)
- Auth flow with login/signup stack (`app/auth`) wired via `expo-router`
- Tab navigator with Home, Search, History (`app/(tabs)`)
- Theme tokens for colors, spacing, typography (`theme/*`)
- Reusable UI primitives: Typography and Button components (`components/commons/*`)
- Screen container with safe-area, keyboard, and scroll helpers (`components/layout`)
- Pre-bundled Nunito and Space Mono fonts loaded at app start (`app/_layout.tsx`)
- Planned: Multi‑hop route engine with mode changes and confidence score
- Planned: Crowdsourced fare ranges per segment with post‑trip prompts
- Planned: Nearby places (curated/crowdsourced) using device location

## Tech Stack

- Expo SDK 53, React Native 0.79, React 19
- Expo Router 5 (file-based routing)
- React Navigation Tabs (via Expo Router)
- TypeScript

Key dependencies are declared in `package.json`.

## How It Works (Planned)

1. User enters destination (and optionally origin or uses current location).
2. App suggests a multi‑hop route, e.g. “Along cab to Berger → Minibus to Wuse → Keke to destination”.
3. Each segment shows mode, distance, estimated time, and fare range with a confidence meter.
4. After arrival, the app prompts for the fare paid (and optional notes like surge, rain, late night).
5. Fare submissions update the fare model for each segment and improve future estimates.

Notes:
- Fares are stored as ranges and weighted by recency/volume of submissions.
- Time estimates can be heuristic initially (distance + mode‑specific average speeds) and improved later.
- Confidence reflects the number and recency of submissions and outlier filtering.

## Project Structure

```
rouche/
├─ app/                      # Routes (Expo Router)
│  ├─ _layout.tsx            # Root stack + font loading + splash
│  ├─ index.tsx              # App entry: decides where to route
│  ├─ onboarding.tsx         # Onboarding carousel
│  ├─ auth/                  # Auth stack
│  │  ├─ _layout.tsx
│  │  ├─ login.tsx
│  │  └─ signup.tsx
│  └─ (tabs)/                # Tabbed app shell
│     ├─ _layout.tsx
│     ├─ index.tsx           # Home
│     ├─ search.tsx
│     └─ history.tsx
├─ components/
│  ├─ commons/
│  │  ├─ button/
│  │  └─ typography/
│  ├─ layout/
│  │  ├─ index.tsx           # ScreenContainer
│  │  └─ utils.ts
│  └─ spacer/
├─ theme/                    # Theming system
│  ├─ color.ts
│  ├─ index.ts
│  ├─ spacing.ts
│  ├─ typography.ts
│  └─ scaling.ts
├─ constants/                # Legacy constants (some overlap with theme)
├─ assets/
│  ├─ fonts/                 # Nunito, Space Mono
│  └─ images/
└─ app.json                  # Expo config
```

## Nearby Places

- Uses coarse location (with user permission) to show “nice places” nearby: markets, food spots, attractions.
- Start with a small curated list; later add community submissions and/or OSM integration.
- Show distance, quick tips (e.g., busy hours), and basic categories.

## Getting Started

Prerequisites:

- Node.js 18+ and npm
- For iOS: Xcode + iOS Simulator (macOS)
- For Android: Android Studio + SDK + emulator

Install dependencies:

```bash
npm install
```

Start the app (choose platform from Expo Dev Tools):

```bash
npm run start
# or
npx expo start
```

Run directly on platform:

```bash
npm run android
npm run ios
npm run web
```

Lint:

```bash
npm run lint
```

## Data Model (Proposed)

- Segment: `id`, `from` (lat/lng or stop id), `to`, `mode` (along|minibus|keke|okada|walk), `typicalFareRange` { low, high, currency }, `sourcesCount`, `confidence`, `updatedAt`.
- Route: `id`, `segments[]`, `estimatedTimeMinutes`, `fareLow`, `fareHigh`, `confidence`.
- FareSubmission: `id`, `segmentId`, `amount`, `currency`, `timeOfDay`, `date`, `conditions` (rain|peak|night), `notes?`, `loc?` (coarse), `userTrust?`.
- Place: `id`, `name`, `category`, `location`, `rating?`, `tags?`.

Initial implementation can store data locally or in a simple backend (e.g., Supabase/Firebase/Express API). Add validation and outlier filtering for submissions.

## Routing

This project uses Expo Router. Screens are colocated under `app/` and routed by file name. The root layout (`app/_layout.tsx`) configures a hidden-header stack and registers the main route groups.

Initial navigation happens in `app/index.tsx`, which currently redirects to onboarding by default. Swap the `router.replace` call to take users to `/auth` or `/(tabs)` once your state checks (e.g., storage/session) are wired.

## Theming & UI

- Theme tokens live in `theme/*` and are aggregated by `theme/index.ts`.
- Typography components export variants like `Heading2`, `BodyText` for consistent text styles (`components/commons/typography`).
- Button component supports variants, sizes, loading, and optional icons (`components/commons/button`).
- Use `ScreenContainer` for consistent padding, safe-area handling, and optional scrolling (`components/layout/index.tsx`).

Example usage:

```tsx
import { Heading2, BodyText } from '@/components/commons/typography';
import { Button } from '@/components/commons/button';
import { ScreenContainer } from '@/components/layout';

export default function Example() {
  return (
    <ScreenContainer paddingTop paddingBottom>
      <Heading2>Welcome</Heading2>
      <BodyText color="secondary">Let’s get started</BodyText>
      <Button title="Continue" variant="primary" onPress={() => {}} />
    </ScreenContainer>
  );
}
```

Fonts are loaded in `app/_layout.tsx` via `expo-font` and mapped in `theme/typography.ts`. Use the provided typography components to ensure correct font weights.

## Configuration

- App configuration is in `app.json` (name, icons, splash, bundles).
- New architecture is enabled and Expo Router plugin is registered.

## Building

- Local device builds:
  - Android: `npm run android`
  - iOS: `npm run ios`
- For production builds, consider using EAS Build (requires an Expo account and `eas.json`).

## Troubleshooting

- Metro cache issues: stop packager and run `expo start -c`.
- iOS pods (macOS): from `ios/` run `pod install` if native deps change.
- Android emulator not found: open Android Studio, start an emulator, then `npm run android`.

## Roadmap (suggested)

- Persist onboarding completion and auth session
- Real backend/API integration for login and data
- Replace placeholder lists with live content
- Light/Dark theme refinement and theme switcher
- Unit tests for UI primitives
- Multi‑hop route engine MVP (static graph → dynamic graph)
- Fare submission pipeline, moderation, outlier handling
- Nearby places curation flow + submission review
- Confidence scoring and per‑time‑of‑day fare modeling
- Offline hints and last‑known prices

## License

Add your license of choice here (MIT, Apache-2.0, etc.).

## Community & Safety

- Do not share precise user location or personally identifying data.
- Store only the minimum needed for fare accuracy; prefer coarse location.
- Consider spam/outlier detection and a light trust system for submissions.
