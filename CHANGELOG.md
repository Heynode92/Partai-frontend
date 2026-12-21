# Changelog

## 0.2.10 — 2026-12-22

- Redesigned the expanded desktop header with a full-width emerald masthead, a public contact shortcut, and an ivory navigation row.
- Preserve the existing floating glass dock once the masthead scrolls out of view. Mobile navigation and its layout are unchanged.
- Passed typecheck, production build, and Chromium checks at eight viewport widths for both header states, navigation, and layout overflow.

## 0.2.9 — 2026-12-22

- Replaced the dark sitemap block with a light four-column footer for the site identity, organization links, public resources, and central secretariat contacts.
- Reused the KPU-listed address, email, and telephone across the footer and contact page; kept the existing site-status notice and routes.
- Adjusted the mobile layout and reserved clearance for the support launcher. Passed typecheck, production build, and Chromium checks at eight viewport widths.

## 0.2.8 — 2026-12-22

- Added a branded welcome screen with a conversation entry point and direct links for contacts, public feedback, and documents.
- Hide the floating launcher while the help panel is open. Keep one close control, Escape dismissal, and focus restoration to the launcher.
- Kept guided chat local and tested welcome, chat, dismissal, and navigation at five Chromium viewport sizes. Typecheck and production build passed.

## 0.2.7 — 2026-12-22

- Redesigned the help popover as a guided chat window with a dedicated header, a scrollable transcript, and quick replies.
- Provide local responses for secretariat contacts, public feedback, and document navigation without collecting messages or implying a live operator is available.
- Passed typecheck, production build, and Chromium tests at five viewport sizes covering quick replies, dismissal, focus, and navigation.

## 0.2.6 — 2026-12-22

- Added a floating help launcher with links to the existing secretariat and public feedback pages. The panel does not collect messages or imply live chat is staffed.
- Supports keyboard opening, Escape dismissal, and a direct contact link on browsers without popovers.
- Passed typecheck, production build, and Chromium interaction checks at five desktop and mobile viewport sizes.

## 0.2.5 — 2026-12-22

- Split the desktop header into a dedicated identity row and a floating glass navigation dock. Keep only the dock pinned as the visitor scrolls.
- Use a compact glass bar on smaller screens without changing drawer navigation, route behavior, or keyboard dismissal.
- Add a solid surface fallback for unsupported backdrop filters and reduced-transparency preferences.
- Passed typecheck, production build, and Chromium checks at seven widths for navigation, sticky behavior, and overflow. Verified the reduced-transparency override.

## 0.2.4 — 2026-12-22

- Replaced the dark header with a compact ivory editorial masthead, centered desktop navigation, a serif wordmark, and a quieter emerald document shortcut.
- Refined desktop menus and active indicators while preserving all links, keyboard dismissal, and the existing mobile drawer.
- Passed typecheck and production build. Verified sticky behavior, navigation, and no horizontal overflow at seven Chromium viewport widths (320–1892 px).

## 0.2.3 — 2026-12-22

- Expanded the people directory to five sourced profiles with individual detail pages.
- Preserved the three dated KPU officer records on the organization page and distinguished historical and public roles from that roster.
- Passed typecheck, production build, and route rendering checks for the directory, five details, and missing-profile state.

## 0.2.2 — 2026-12-22

- Redesigned mobile navigation as a right-side drawer with 320 ms entry and exit transitions, a blurred backdrop, active route indicators, grouped icon links and a pinned document shortcut.
- Preserved native modal focus handling, Escape dismissal, backdrop dismissal, route navigation and reduced-motion support. Browsers without discrete visibility transitions receive a simplified motion fallback.
- Passed typecheck and production build. Verified opening, closing, route changes, active links and backdrop dismissal in Chrome at mobile and tablet widths. Rechecked all 90 route and viewport combinations.

## 0.2.1 — 2026-12-22

- Reworked the sticky masthead and mobile drawer with a larger crest, stacked branding, emerald surface, active navigation indicators and a compact document shortcut.
- Verified typecheck, production build, desktop dropdown and mobile drawer. Checked 18 route cases at five widths for image loading, headings and horizontal overflow.

## 0.2.0 — 2026-12-22

- Replaced the compact homepage overrides with an ivory editorial cover, integrated photo controls, a quick navigation strip and responsive program and publication sections.
- Rebuilt the sticky header, dropdowns, modal mobile navigation, site directory and footer. Added keyboard dismissal, skip navigation, route focus and page titles.
- Extracted public records and source links into reusable reading pages. Preserved the existing routes, dated officer records, example topic disclaimers and limits of frontend-only services.
- Added photo loading and unavailable states, informative descriptions and progressive motion that respects reduced motion.
- Verified TypeScript and production build. Compared the previous and updated layouts in Chrome at 1440, 820 and 390 px. Checked heading count, loaded images and horizontal overflow for 18 route cases at 320, 390, 820, 1040 and 1440 px. Exercised dropdown dismissal, mobile navigation and gallery controls.
- No new dependencies or backend integration. External publications and current office holders were not independently revalidated.

## 0.1.4 — 2026-12-22

- Adjusted homepage layout, heading scale, navigation surface, carousel framing and shortcut grid for a compact editorial presentation.
- Preserved existing content, routes, assets and scroll reveal behavior.
- Build and visual validation pending.


## 0.1.3 — 2026-12-22

- Added progressive scroll entrance animations across public content sections using native IntersectionObserver.
- Preserved reduced-motion preferences, keyboard focus visibility and route cleanup without new dependencies.
- Typecheck, production build and browser validation pending.


## 0.1.2 — 2026-12-22

- Added sourced institutional information, historical leadership records, public documents and official publication links.
- Refined editorial surfaces and source links.
- Build and browser validation pending; no backend or live news integration.


## 0.1.1 — 2026-12-22

### Changed
- Adopted an emerald, white and gold glossy institutional theme across public pages.
- Replaced the generic brand mark with the provided party icon and favicon, and centralized configurable brand identity.
- Reworked the homepage with an aspect-ratio-preserving banner carousel, automatic and manual controls, and responsive information cards.
- Added reduced-motion handling and Vite client type declarations.

### Validation
- TypeScript and Vite production build passed.
- Browser visual checks unavailable because the Chromium executable is missing.

## 0.1.0 — 2026-12-21

### Added
- Vite + React + TypeScript + Tailwind CSS frontend scaffold.
- Responsive public-facing institutional homepage and shared navigation.
- Routes for profile, vision/mission, programs and details, news, organization, people, events, regions, transparency, documents, membership, aspirations, and contact.
- Transparent empty states for official data and backend-dependent workflows.
- Environment-based site branding, governance instructions, and privacy safeguards.

### Limitations
- Frontend only; no functional CMS, member authentication, application form, or aspiration submission.
- All party branding and published factual data must be supplied and verified before official release.
- Local install/build validation unavailable in current execution environment.

