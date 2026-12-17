# Purple Merit frontend assignment â€” Creators.app

A single React/Vite application implementing the login/onboarding and booking flows based on the 26 login and 19 booking SVG exports supplied for the assignment. Interactive HTML/CSS components, not full-screen SVG overlays.

## Run locally

Node.js 20+ and npm required.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. For a production build run `npm run build`; preview with `npm run preview`.

## Demo walkthrough

1. Click Sign In on the landing page. Existing account: `aanya@example.com`, password `Creator123!`. New account: any other valid email, password at least 8 characters including a letter, number and symbol.
2. Mobile login: any 10-digit number, OTP `123456`. Password recovery and social login are simulated.
3. Complete profile. Username `aanya`, `admin`, `creator` demonstrates unavailable username error. Other valid usernames proceed. Optional PNG/JPEG upload (under 10 MB, at least 300 Ã— 300 px); crop/zoom locally.
4. Customize website, then choose Complete Building the Website or Skip to Dashboard. Both enter Bookings.
5. Set up bookings: toggle days, add/edit/remove time slots, copy hours, add unavailable dates, change rules, save/discard. Saved availability uses localStorage when available.
6. Back to Bookings: view requests, accept or decline, inspect upcoming calls, view past declined requests, copy demo booking link. The Demo call timing controls exercise scheduled, join-window and started states without waiting for a real appointment.

## Design and architecture

`src/App.js` is the login/onboarding flow, `src/Booking.js` is the booking flow, `src/styles.css` and `src/booking.css` are scoped styling. `public/assets` contains extracted design imagery including booking avatars. All components are real interactive DOM controls. A responsive adaptation is provided for narrower viewports; only desktop reference designs were supplied. Some fonts, icons, website preview details, calendar UI (native date inputs), and booking dashboard variants are approximations, not pixel-perfect replicas. The design exports show inconsistent dashboard variants; the implementation combines shared states into a single coherent flow. Additional sidebar destinations are placeholders outside the assignment scope.

## Verification

- `node --check src/App.js` and `node --check src/Booking.js` passed.
- Offline Chromium harness using locally available React 16 UMD verified: add Monday hours, copy to Tuesday, add unavailable date, save, decline Priya request, accept Rohan request, join-window demonstration, unsaved discard, and email/password/profile/onboarding-to-booking navigation. No uncaught page errors during these checks. The harness is not the actual React 18/Vite production build.
- The npm registry is unavailable in the execution environment; React 18/Vite production build and deployed URL must be verified locally or in CI. Full visual regression, accessibility audit and all screen-state checks remain outstanding.
- Auth, OTP, password reset, refunds, AI calls, booking link and video meeting are simulated frontend behavior. No real payment, authentication, email, SMS, backend or video service is connected. Do not enter real credentials.

## Deploy

Create one GitHub repository, push this project, then import it into Vercel. Vite preset, build command `npm run build`, output directory `dist`. `vercel.json` supplies the build settings. Open the deployment URL and repeat the demo walkthrough before submission.

