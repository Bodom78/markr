# Plan: Convert Webflow Single-Page Site to Next.js (Page Router)

## Context

The working reference site at `src/reference.html` was exported from Webflow (`fady-khalife-markr.webflow.io`). The Webflow site will eventually go offline, so all CDN assets must be downloaded and served locally. The site is a single-page marketing site for "Markr" (an AI-powered K–12 assessment platform) with 7 sections: Nav, Hero, About, Features, For Schools, FAQ, Subscribe, and Footer.

## Approach

1. **Download all external assets** (CSS, images) into the project so nothing depends on Webflow CDNs.
2. **Break the single HTML into React components** — one per section — composed in a single `index.js` page.
3. **Replace Webflow JS** (jQuery, webflow.js) with React-native implementations:
   - Mobile nav toggle → React `useState` (replaces `w-nav` behavior: toggles `w--open` class on menu and button)
   - Accordion/FAQ dropdowns → React `useState` (replaces `w-dropdown` behavior: toggles `w--open` class on answer list)
   - Smooth scroll anchor links → CSS `scroll-behavior: smooth` on `html`
   - Form submissions → local API route at `src/pages/api/subscribe.js` that returns `{ success: true }`
4. **Use Next.js font loader** (`next/font/google`) for Roboto (400/500/600/700) and DM Mono (400). Configure in `_app.js` with CSS variables to match the existing `--_theme---typography--font-family-*` custom properties.
5. **Replace `src/styles/globals.css`** with the downloaded CSS content. The CSS contains all styling, CSS variables, responsive breakpoints, and data-URI embedded icons. No references to "webflow" anywhere — it becomes the project's own stylesheet.
6. **Preserve the `.nav-link.device` pattern**: On desktop, regular `.nav-link` shows; on mobile (≤767px), `.nav-link.device` shows with larger text for the full-screen overlay menu. This is handled purely by CSS media queries already in the Webflow CSS.
7. **Clean up Webflow cruft**: remove `data-wf-*` attributes, empty placeholder divs, and the Webflow badge style.

## Files to Modify / Create

### New files to create:

| File | Purpose |
|------|---------|
| `public/images/logo-32.png` | Favicon (32×32) |
| `public/images/logo-48.png` | Favicon (48×48) |
| `public/images/logo-180.png` | Apple touch icon (180×180) |
| `public/images/logo-192.png` | Favicon (192×192) |
| `public/images/logo-512.png` | Favicon (512×512) |
| `public/images/icon-1.png` through `public/images/icon-12.png` | Section icons |
| `public/images/stars.png` | Testimonial star ratings |
| `public/images/menu.png` | Mobile hamburger menu icon |
| `src/components/Navbar.js` | Navigation bar component |
| `src/components/Hero.js` | Hero/header section |
| `src/components/About.js` | "How it works" section |
| `src/components/Features.js` | "Capabilities" section |
| `src/components/ForSchools.js` | Testimonials section |
| `src/components/FAQ.js` | FAQ accordion section |
| `src/components/Subscribe.js` | Email subscribe section |
| `src/components/Footer.js` | Footer component |
| `src/components/Layout.js` | Layout wrapper (Nav + main + Footer) |

### Files to modify:

| File | Change |
|------|--------|
| `src/pages/index.js` | Replace boilerplate with composed components |
| `src/pages/_app.js` | Configure `next/font/google` for Roboto + DM Mono, import `globals.css` |
| `src/pages/_document.js` | Add favicon/meta tags |
| `src/styles/globals.css` | Replace entirely with downloaded CSS + minimal additions for accordion/smooth scroll |

### Files to remove:

| File | Reason |
|------|--------|
| `src/styles/Home.module.css` | Replaced by Webflow CSS |
| `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg` | Next.js boilerplate assets |

## Reuse

- Existing `_app.js` wrapper pattern — stays as-is, just add `next/font/google` config and `globals.css` import.
- Next.js `Head` component for per-page meta tags.
- Next.js `Image` component for optimized responsive images.
- Next.js API routes (`src/pages/api/`) for the form submission stub.
- Existing `public/images/dashboard.png` for the hero image (use with `next/image` instead of the 4 avif variants).

## Key Technical Details

### CSS Variables (from Webflow CSS, line 2057)
```css
--_theme---colors--white: #fff;
--_theme---colors--purple-500: #492d80;
--_theme---colors--purple-400: #7b59bf;
--_theme---colors--purple-100: #f6f2ff;
--_theme---colors--black: #333;
--_theme---colors--white-50: #ffffff80;
--_theme---colors--purple-200: #e5d9ff;
--_theme---colors--yellow-a700: #ffd600;
--_theme---typography--font-family-primary: Roboto, sans-serif;
--_theme---typography--font-family-secondary: "DM Mono", sans-serif;
```

### Nav Link Pattern
- **Desktop**: `.nav-link` visible (small text), `.nav-link.device` hidden (`display: none`)
- **Mobile (≤767px)**: `.nav-link` hidden, `.nav-link.device` visible (large text, full-screen overlay)
- **"Get early access" CTA** (`.nav-cta`): hidden on mobile
- We keep both sets of links in the JSX; CSS handles visibility automatically.

### Accordion Pattern
- Webflow JS toggles `.w--open` class on `.w-dropdown-list` and `.w-dropdown-toggle`
- In React, we toggle a custom `open` class and add CSS rule: `.accordion-answer.open { display: block; }` and `.accordion-toggle.open { border-bottom: 1px none; }`
- The `.w-icon-dropdown-toggle` icon rotates via Webflow's `w--open` — we need a small CSS addition for `.accordion-icon.open { transform: rotate(180deg); }`

## Steps

- [ ] 1. **Download all external assets**
  - Download the Webflow CSS and replace `src/styles/globals.css` with its contents
  - Download all images from `cdn.prod.website-files.com` → `public/images/` (excluding dashboard avifs — use the existing `dashboard.png`)

- [ ] 2. **Set up fonts via next/font/google**
  - In `_app.js`, import `Roboto` and `DM_Mono` from `next/font/google`
  - Configure subsets (`latin`) and weights (Roboto: 400,500,600,700; DM Mono: 400)
  - Use the `variable` option to set CSS custom properties (e.g., `--font-roboto`, `--font-dm-mono`)
  - Add the generated classNames to the app wrapper so fonts load with Next.js optimization
  - The existing CSS `font-family` declarations will fall back to the standard names; Next.js ensures the fonts are loaded and available

- [ ] 3. **Create the Layout component** (`src/components/Layout.js`)
  - Renders Navbar at top, then `{children}` in a `<main className="wrapper">`, then Footer at bottom

- [ ] 4. **Create the Navbar component** (`src/components/Navbar.js`)
  - Logo image + "Markr" text
  - Both sets of nav links (regular + `.device` class for mobile) pointing to `#about`, `#features`, `#for-schools`, `#faq`, `#subscribe`
  - "Get early access" CTA button (hidden on mobile via existing CSS)
  - Hamburger menu icon for mobile
  - React `useState` (`menuOpen`) toggles `w--open` class on `.w-nav-menu` and `.w-nav-button`
  - Close menu when a link is clicked

- [ ] 5. **Create the Hero component** (`src/components/Hero.js`)
  - Anchor div with `id="home"`
  - AI badge with icon and "AI-Powered Assessment Platform" text
  - H1 heading with purple highlight span
  - Mobile dashboard image using `next/image` with `public/images/dashboard.png` (hidden on desktop via `.hero-device-image` CSS)
  - Description paragraph
  - Email form posting to `/api/subscribe` with email input + submit button
  - Success/error message divs (shown conditionally via React state)
  - Fine-print text
  - Desktop dashboard image also using `next/image` with `dashboard.png` (`.hero-right`)

- [ ] 6. **Create the About component** (`src/components/About.js`)
  - "How it works" with 3 step cards (Create, Assign, AI marks)
  - Icons using local image paths

- [ ] 7. **Create the Features component** (`src/components/Features.js`)
  - 6 capability cards with icons and category tags

- [ ] 8. **Create the ForSchools component** (`src/components/ForSchools.js`)
  - Section heading "Trusted by principals who've tried everything else."
  - 3 testimonial cards each with: star rating image, quote text, author initials badge, name, role, school

- [ ] 9. **Create the FAQ component** (`src/components/FAQ.js`)
  - Left column: section name "FAQ", heading, email link
  - Right column: 6 accordion items
  - Each item: toggle (question + chevron icon) + answer panel
  - Implement with React `useState` tracking which item is open (or individual open states)
  - Toggle `open` class on `.accordion-answer` and `.accordion-toggle` to show/hide
  - Small CSS addition needed: `.accordion-answer.open { display: block; }` and `.accordion-toggle.open { border-bottom: 1px none; }` and `.accordion-icon.open { transform: rotate(180deg); }`

- [ ] 10. **Create the Subscribe component** (`src/components/Subscribe.js`)
  - Left column: heading, description, 4 bullet points with check icons
  - Right column: form with 3 fields (work email *, role, school name) + submit button
  - Form posts to `/api/subscribe`
  - Success/error messages (conditional via React state)
  - Fine print below form

- [ ] 11. **Create the Footer component** (`src/components/Footer.js`)
  - Logo + description
  - 3 link columns: Product (Features, Integrations, Security, Pricing, Changelog), Schools (For Principals, For Teachers, Implementation, Training, Support), Company (About, Blog, Press, Careers, Contact)
  - All links are `href="#"` (placeholder)
  - Bottom bar: copyright + Privacy Policy / Terms of Service / Cookie Policy links

- [ ] 12. **Rewrite `src/pages/index.js`**
  - Import Layout and all section components
  - Compose sections inside Layout: Hero, About, Features, ForSchools, FAQ, Subscribe
  - Use `next/Head` for title, meta description, OG tags, twitter cards (matching reference.html)

- [ ] 13. **Update `_app.js` and `_document.js`**
  - `_app.js`: import `Roboto` and `DM_Mono` from `next/font/google`, configure with CSS variables, render with font classes
  - `_document.js`: add favicon `<link>` tags for the 5 logo sizes

- [ ] 14. **Add supplemental CSS rules** to the end of `src/styles/globals.css`
    - `html { scroll-behavior: smooth; }` for anchor link scrolling
    - Accordion open state rules: `.accordion-answer.open { display: block; }`
    - Accordion toggle open state: `.accordion-toggle.open { border-bottom: 1px none var(--_theme---colors--purple-100); }`
    - Accordion icon rotation: `.accordion-icon.open { transform: rotate(180deg); }`
    - Webflow badge hiding (carried over from reference.html)

- [ ] 15. **Create API route** (`src/pages/api/subscribe.js`)
  - Accept POST requests
  - Return `{ success: true }` with 200 status
  - Stub that can later be replaced with real email service integration

- [ ] 16. **Test and verify**
  - `npm run dev` — site loads without errors at `localhost:3000`
  - All 7 sections render correctly with proper styling
  - Mobile hamburger menu opens/closes
  - FAQ accordion items expand/collapse on click
  - Nav anchor links scroll smoothly to sections
  - Form submission shows success message
  - No browser console errors about missing assets or Webflow JS
  - All images load from local `/images/` paths (dashboard.png + downloaded icons)
  - Fonts (Roboto, DM Mono) load from Google Fonts
  - Network tab: no requests to `cdn.prod.website-files.com` or `webflow.com`
  - `npm run build` completes without errors
