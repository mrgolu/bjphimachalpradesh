# Project memory

## Product intent & audience

- Project is a BJP Himachal Pradesh political party website converted into a PWA (installable web app).
- Audience includes mobile users on Android/iOS; iPhone users directed to Safari "Add to Home Screen."

## Brand personality & voice

- Political party branding centered on the BJP logo (used for app icon and logo).
- Tone implied: official, community-oriented, campaign-ready.

## Visual design & UX direction

- App icon derived from the BJP logo, scaled to required PWA icon sizes.
- Standalone full-screen launch experience; mobile-safe viewport and status-bar settings.
- Install prompt shown only on browsers that support installation; install card integrated into UI without altering existing pages/content.

## Decisions, constraints & rationale

- Chose a PWA over a native app: installable on phones/desktops, custom icon, offline app shell — built with existing Vite + React + Tailwind stack.
- Offline support limited to app shell startup, not full content caching.
- Existing build toolchain emits a stale browser-compatibility data warning; non-blocking, left as-is.

## Open questions & assumptions

- Assumes no additional packages needed for PWA features beyond the current template.
- iOS lacks native install prompt; relies on user-initiated "Add to Home Screen."
- Full offline content strategy (beyond the shell) not yet defined.