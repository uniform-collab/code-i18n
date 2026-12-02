# Localized Next.js + Uniform example

A small localized Uniform project with three locales, built with the Next.js App Router and `next-intl`.

Based on Uniform's [`nextjs-app-router-localization-starter`](https://github.com/uniformdev/examples/tree/main/examples/nextjs-app-router-localization-starter).

## Content model

**Locales:** `en` (default), `de`, `nl`

**`hero` component**

| Param | Help text | Example value on the Hello page |
|---|---|---|
| `title` | Localizable · Localized | en "Hello World", de "Hallo Welt", nl "Hallo Wereld" |
| `description` | Localizable · Localized | a value per locale |
| `tagline` | Localizable · Not localized | one shared value |
| `eyebrow` | Not localizable | one shared value |

**`header` component**, used through the **Site Header** component pattern in the Page `header` slot:

| Param | Help text | Value in pattern |
|---|---|---|
| `homeLabel` | Localizable · Localized | en "Home", de "Startseite", nl "Home" |
| `showLanguageSwitcher` | Not localizable | `true` |

**Pages:** Home (`/en`), About Us (`/en/about-us`, `/de/uber-uns`, `/nl/over-ons`), Hello (`/en/hello`, `/de/hallo`, `/nl/hallo`)

## Getting started

1. Create an empty Uniform project and an API key with the Developer role.
2. Create `.env` (CLI) and `.env.local` (Next.js) with:

   ```
   UNIFORM_API_KEY=
   UNIFORM_PROJECT_ID=
   UNIFORM_PREVIEW_SECRET=hello-world
   ```

3. Install and push the content:

   ```bash
   npm install
   npm run push      # locales, components, patterns, compositions, project map
   npm run publish   # publish patterns and compositions
   npm run dev
   ```

4. In Uniform, set the preview URL to `http://localhost:3000/api/preview?secret=hello-world`.
