# \# Purple Merit - Frontend Developer Assignment

# 

# \## Project Overview

# 

# A responsive frontend application implementing the creator authentication, onboarding, website customization and booking management flows provided in the Purple Merit Figma assignment.

# 

# The implementation focuses on design fidelity, interactive functionality, reusable React components, maintainable code and a consistent user experience.

# 

# \## Live Application

# 

# \*\*Deployment:\*\* https://purple-merit-assignment-sage.vercel.app/

# 

# \*\*Source Code:\*\* https://github.com/Bhaskar86gh/PurpleMerit-assignment

# 

# \## Technology Stack

# 

# \- React.js 18

# \- JavaScript (ES6+)

# \- Vite 6

# \- HTML5

# \- CSS3

# \- LocalStorage

# \- Playwright

# \- Git and GitHub

# \- Vercel

# 

# \## Features

# 

# \### Authentication and Onboarding

# 

# \- Email-based login and registration

# \- Mobile number login

# \- OTP verification and resend

# \- Password recovery

# \- Password visibility toggle

# \- Form validation and error states

# \- Profile completion

# \- Username availability validation

# \- Profile photo upload and cropping

# \- Website customization and preview

# 

# \### Booking Management

# 

# \- Bookings dashboard

# \- Fan booking requests

# \- Accept and decline requests

# \- Booking details side panel

# \- Upcoming and past booking states

# \- Booking link interaction

# \- Simulated video call states

# 

# \### Availability Management

# 

# \- Weekly availability scheduling

# \- Add, edit and remove time slots

# \- Copy availability across days

# \- Interactive calendar and unavailable date selection

# \- Booking rules configuration

# \- Save and discard changes

# \- Unsaved changes confirmation

# \- LocalStorage-based availability persistence

# 

# \### User Interface

# 

# \- Implementation based on 45 supplied Figma design states

# \- Original design imagery and profile assets

# \- Responsive desktop and mobile layouts

# \- Interactive forms, dialogs, popovers and notifications

# \- Loading, validation, success and error states

# 

# \## Getting Started

# 

# \### Prerequisites

# 

# \- Node.js 20 or later

# \- npm

# 

# \### Installation

# 

# ```bash

# npm install

# ```

# 

# \### Development Server

# 

# ```bash

# npm run dev

# ```

# 

# Open the local URL displayed in the terminal.

# 

# \### Production Build

# 

# ```bash

# npm run build

# ```

# 

# \### Preview Production Build

# 

# ```bash

# npm run preview

# ```

# 

# \## Demo Credentials

# 

# | Field | Value |

# |---|---|

# | Email | aanya@example.com |

# | Password | Creator123! |

# | Mobile number | Any valid 10-digit number |

# | OTP | 123456 |

# 

# For registration, use another valid email address and a password containing at least eight characters, including a letter, number and symbol.

# 

# Usernames `aanya`, `admin` and `creator` demonstrate the username-unavailable validation state.

# 

# \## Application Walkthrough

# 

# 1\. Open the landing page.

# 2\. Select Sign In or Join as a Creator.

# 3\. Complete email or mobile authentication.

# 4\. Complete the creator profile.

# 5\. Customize the creator website.

# 6\. Continue to the bookings dashboard.

# 7\. Configure weekly availability and booking rules.

# 8\. View, accept or decline booking requests.

# 9\. Explore booking details and upcoming call states.

# 

# \## Project Structure

# 

# ```text

# purplemerit-assignment/

# |-- public/

# |   |-- assets/

# |-- src/

# |   |-- App.js

# |   |-- Booking.js

# |   |-- styles.css

# |   |-- booking.css

# |-- tests/

# |   |-- assignment.spec.cjs

# |-- index.html

# |-- package.json

# |-- package-lock.json

# |-- playwright.config.cjs

# |-- playwright.live.config.cjs

# |-- vercel.json

# |-- README.md

# ```

# 

# \## Quality Assurance

# 

# Playwright is used for automated browser-based functional testing.

# 

# \### Install Test Browser

# 

# ```bash

# npx playwright install chromium

# ```

# 

# \### Local Functional Testing

# 

# ```bash

# npx playwright test --config=playwright.config.cjs

# ```

# 

# \### Live Deployment Testing

# 

# ```bash

# npx playwright test --config=playwright.live.config.cjs

# ```

# 

# \### Verified Results

# 

# | Verification | Result |

# |---|---|

# | Local functional tests | 10/10 passed |

# | Live deployment functional tests | 10/10 passed |

# | Production build | Passed |

# | Visual QA | 45 design states evaluated |

# | Mobile onboarding test | Passed |

# 

# The automated tests cover authentication, password validation, password recovery, OTP verification, profile validation, photo cropping, availability management, booking interactions, unsaved changes and mobile onboarding.

# 

# \## Design Fidelity

# 

# The application was developed using the supplied Figma design references, covering 26 authentication and onboarding states and 19 booking-related states.

# 

# Visual QA was performed using browser screenshots and pixel-difference comparisons. Multiple refinement cycles addressed layout, original image assets, calendar controls, booking cards, dialogs, spacing and side-panel presentation.

# 

# Some visual differences remain in typography, icons, spacing, calendar presentation and dashboard variants. Exact pixel-perfect equivalence is not claimed.

# 

# Responsive adaptations have been implemented for smaller screens where desktop-only references were supplied.

# 

# \## Implementation Scope

# 

# This is a frontend-focused recruitment assignment.

# 

# Authentication, OTP delivery, password recovery, social login, payments, refunds and video calls are simulated for demonstration purposes.

# 

# No real authentication server, payment gateway, email service, SMS service or video conferencing backend is connected.

# 

# Please use the provided demonstration credentials rather than personal login credentials.

# 

# Additional navigation destinations outside the requested assignment scope are placeholders.

# 

# \## Deployment

# 

# The application is deployed on Vercel with GitHub integration.

# 

# \- Framework: Vite

# \- Build command: `npm run build`

# \- Output directory: `dist`

# \- Environment variables: Not required

# 

# \## Author

# 

# Bhaskar Ghosh

# 

# Senior UI/UX Designer \& Frontend Developer

# 

# GitHub: https://github.com/Bhaskar86gh

# 

# Developed for the Purple Merit frontend-focused technical assessment.

