# Creators.app — Purple Merit Technical Assignment

A responsive React application implementing the creator login, onboarding, website customization and booking-management workflows from the supplied Figma assignment. This is an interactive frontend prototype submitted for the Full Stack Developer assessment.

**[Live application](https://purple-merit-assignment-sage.vercel.app/)** · **[Source repository](https://github.com/Bhaskar86gh/PurpleMerit-assignment)**

## Review the application

Use the following demonstration credentials; no real account or personal information is required.

| Field | Demo value |
| --- | --- |
| Email | `aanya@example.com` |
| Password | `Creator123!` |
| Mobile number | Any valid 10-digit Indian mobile number (use a fictional test number) |
| OTP | `123456` |

1. Open the live application and select **Sign In** or **Join as a Creator**.
2. Continue with email or mobile authentication. To explore registration, use a different example email address and a password with at least eight characters, including letters, numbers and symbols.
3. Complete the profile using an example name and an available username (such as `aanya.qa`). The usernames `aanya`, `admin` and `creator` demonstrate the unavailable-username state.
4. Explore profile image upload/cropping and customize the website colour and font. Select **Complete Building the Website** or **Skip to Dashboard**.
5. Select **Set up bookings** to configure weekly hours, timezone, booking rules and unavailable dates. Save the settings and select **Bookings** to access the booking list.
6. Under **Needs your response**, open a pending request (Priya Sharma or Rohan Mehta) to test **Accept** and **Decline**. Confirmed upcoming bookings offer cancellation instead of another acceptance or decline.
7. Explore upcoming calls, the more-options menu, booking history, and the local booking-page preview. Expand **Booking link and demo controls** to explore simulated call timing.
8. Open account options in the sidebar to log out.

## Implemented functionality

| Module | Features |
| --- | --- |
| Authentication | Email login and registration, mobile OTP, password validation, password visibility, recovery and form feedback |
| Onboarding | Profile completion, username validation, photo upload, crop and zoom |
| Website customization | Interactive colour and font selection with live preview |
| Booking management | Pending requests, request details, acceptance, decline reasons and optional message, confirmed bookings, cancellation, history and simulated call joining |
| Availability | Weekly schedule, add/edit/remove time slots, copy hours, timezone, booking rules, unavailable-date calendar, conflict warnings, validation and save/discard |
| Interface | Responsive layouts, SVG icons, dialogs, drawers, popovers and notifications |

Availability settings are saved in browser localStorage. Booking transitions are demonstrated using client-side state and sample data.

## Technology stack

React 18 · JavaScript (ES modules) · Vite 6 · HTML5 · CSS3 · localStorage · Playwright · GitHub Actions · Vercel

## Local development

Prerequisites: Node.js 20 or later (Node.js 22 is used by CI), npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

No environment variables, API keys or external services are required for the demo.

## Testing and release verification

The repository includes 23 Playwright browser tests covering the principal user journeys, negative validation scenarios, regression cases and selected mobile interactions.

```bash
npx playwright install chromium
npx playwright test --config=playwright.config.cjs
npx playwright test --config=playwright.live.config.cjs
```

The first configuration runs tests locally; the second targets the deployed Vercel application.

### Verified results — 18 December 2026

| Check | Result |
| --- | --- |
| Production build | Passed |
| Development browser regression suite | 23/23 passed (30.7 seconds) |
| Live production browser suite | 23/23 passed (38.7 seconds) |
| Test failures in these runs | 0 |
| Vercel production deployment | Successful |

- [Development QA run](https://github.com/Bhaskar86gh/PurpleMerit-assignment/actions/runs/50274848978)
- [Live production QA run](https://github.com/Bhaskar86gh/PurpleMerit-assignment/actions/runs/50282092015)

Verified application code revision: [ad81657](https://github.com/Bhaskar86gh/PurpleMerit-assignment/commit/ad81657fe49d344e317ab80fa76b5da60f0cbeed). Subsequent documentation-only changes do not alter that application code.

The automated checks verify the covered interactions, including accepting and declining pending requests from the details drawer, cancelling upcoming bookings, invalid/overlapping availability ranges, date selection, website customization, logout and mobile booking actions. They are not an exhaustive certification of every possible interaction.

## Design fidelity and implementation decisions

The implementation uses the 45 supplied Figma reference states as its design basis (26 authentication/onboarding and 19 booking-related states). Shared components are reused across states. Visual refinements include supplied SVG icon vectors, typography, sidebar spacing, availability controls, booking drawers and calendar presentation.

Some icon approximations, typography and spacing differences remain; exact pixel-perfect equivalence across all 45 states has not been verified on the final release. Responsive adaptations are provided for smaller screens.

Pending requests have Accept/Decline actions; confirmed bookings have Cancel booking/Close actions. The latter is an implementation decision to avoid accepting or declining an already-confirmed booking.

## Scope and backend integration

This submission is a frontend prototype, not a live full-stack service. Authentication (including password reset and OTP), payments/refunds, video calls and booking-link interactions are simulated. Demo credentials are not real security credentials. Booking amounts and some dashboard metrics use sample data; navigation outside the requested workflows includes placeholders. There is no server-side authentication, database, real email/SMS delivery, payment processor or video conferencing integration.

A future full-stack extension could introduce a Node.js REST API, database-backed user profiles and bookings, secure authentication, server-side availability validation and authorization, followed by email/SMS and other external integrations. These are proposed extensions, not implemented features.

## Project structure

```text
src/
  App.js                     Authentication and onboarding
  Booking.js                 Booking and availability flows
  design-icons.js            SVG icon components
  styles.css                 Authentication and onboarding styles
  booking.css                Booking and availability styles
  main.js                    React entry point
public/assets/               Application assets
tests/
  assignment.spec.cjs
  functional-regression.spec.cjs
  final-review.spec.cjs
.github/workflows/qa.yml     Automated browser regression gate
playwright.config.cjs       Local tests
playwright.live.config.cjs  Live deployment tests
vercel.json                 Deployment configuration
```

The application is deployed on Vercel using the Vite build (`npm run build`, output: `dist`). Generated dependencies, build output, test reports and original design backups are excluded from source control.

## Author

Bhaskar Ghosh — [GitHub](https://github.com/Bhaskar86gh)

Prepared for the Purple Merit technical assessment.
