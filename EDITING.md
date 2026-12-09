# EDITING.md — the complete guide to the Next Step Studios website

> **Internal working manual.** This file is for changing the website. It is not part
> of the public site. `README.md` describes the site to visitors.

This guide is written for one person: the studio operator, working on Windows, in
Visual Studio Code. It assumes you do not know Astro, TypeScript or Git. Every term
is explained the first time it appears.

You do not need to read this file from start to end. Use the table of contents, find
the job you want, and follow the steps.

---

## The one rule

**Edit the source file. Never edit the generated copy.**

The website is built from source files. A build then writes a second copy into
`dist/`. That second copy is thrown away and rebuilt every time. If you edit it, your
work disappears.

| Edit this | Never edit this |
| --- | --- |
| `src/` | `dist/` |
| `public/` (for files you add yourself) | `public/downloads/*.pdf` |
| `scripts/` | `public/og/` |
| `EDITING.md` | `public/brand/` (generated files) |
| | `src/data/brand-assets.json` |
| | `src/data/releases.json` |

If a file is generated, this guide says so, and names the command that regenerates
it.

---

## The two paths you need

Everything in this guide is relative to this folder:

```text
D:\NextStepStudios\next-step-studios-website
```

That folder is the project. It is also the Git repository. GitHub holds the same
files. When you commit and push, GitHub gets your changes, and the public site
rebuilds itself.

The public site is:

```text
https://next-step-studios-official.github.io
```

---

## How this guide is organized

| Part | What it is for | Read it when |
| --- | --- | --- |
| **Part 0 — Start here** | The basics: folders, the edit loop, the words used | First time only |
| **Part 1 — Common jobs** | One section per job, step by step | Every time you change something |
| **Part 2 — The full directory** | Every page and every file, with its full path | When you need to find a file |
| **Part 3 — Advanced setup** | Contact form, secrets, admin inbox, assistant, brand files | Only when you touch those |
| **Part 4 — Fixing problems** | What to do when something breaks | When something breaks |
| **Part 5 — Reference** | Status values, naming rules, checklists | Quick lookups |

---

## Table of contents

**Part 0 — Start here**

- [0.1 What this website is](#01-what-this-website-is)
- [0.2 The three folders that matter](#02-the-three-folders-that-matter)
- [0.3 The 60-second loop](#03-the-60-second-loop)
- [0.4 Words used in this guide](#04-words-used-in-this-guide)
- [0.5 The ten rules](#05-the-ten-rules)

**Part 1 — Common jobs**

- [1. Change text on a page](#1-change-text-on-a-page)
- [2. Add a new page](#2-add-a-new-page)
- [3. Change the menu or the footer](#3-change-the-menu-or-the-footer)
- [4. Add or edit a project](#4-add-or-edit-a-project)
- [5. Add or edit a devlog entry](#5-add-or-edit-a-devlog-entry)
- [6. Add or edit a policy document](#6-add-or-edit-a-policy-document)
- [7. Add or edit a download](#7-add-or-edit-a-download)
- [8. Change the studio facts, email or links](#8-change-the-studio-facts-email-or-links)
- [9. Replace an image](#9-replace-an-image)
- [10. Change colours, fonts or spacing](#10-change-colours-fonts-or-spacing)
- [11. Edit the roadmap, changelog, FAQ or glossary](#11-edit-the-roadmap-changelog-faq-or-glossary)
- [12. Edit the team list](#12-edit-the-team-list)
- [13. Edit the bot commands and modules](#13-edit-the-bot-commands-and-modules)
- [14. Edit the NOVA OS page](#14-edit-the-nova-os-page)
- [15. Publish a change](#15-publish-a-change)

**Part 2 — The full directory**

- [2.1 Every page at a glance](#21-every-page-at-a-glance)
- [2.2 The home page](#22-the-home-page)
- [2.3 Projects pages](#23-projects-pages)
- [2.4 Devlog pages](#24-devlog-pages)
- [2.5 Policy pages](#25-policy-pages)
- [2.6 Places Left Behind documentation pages](#26-places-left-behind-documentation-pages)
- [2.7 Downloads pages](#27-downloads-pages)
- [2.8 Bot pages](#28-bot-pages)
- [2.9 Studio pages](#29-studio-pages)
- [2.10 Reference pages](#210-reference-pages)
- [2.11 System pages](#211-system-pages)
- [2.12 Content folders](#212-content-folders)
- [2.13 Shared modules in src/lib](#213-shared-modules-in-srclib)
- [2.14 Components](#214-components)
- [2.15 Styles](#215-styles)
- [2.16 Data files](#216-data-files)
- [2.17 Public folders](#217-public-folders)
- [2.18 Scripts and commands](#218-scripts-and-commands)
- [2.19 Server and configuration](#219-server-and-configuration)

**Part 3 — Advanced setup**

- [3.1 The contact form and the contact service](#31-the-contact-form-and-the-contact-service)
- [3.2 .env and secrets](#32-env-and-secrets)
- [3.3 The admin inbox](#33-the-admin-inbox)
- [3.4 The Step assistant](#34-the-step-assistant)
- [3.5 Regenerate the brand, banners and share cards](#35-regenerate-the-brand-banners-and-share-cards)
- [3.6 GitHub Releases](#36-github-releases)
- [3.7 The live status feed](#37-the-live-status-feed)
- [3.8 Future accounts and the game launcher](#38-future-accounts-and-the-game-launcher)

**Part 4 — Fixing problems**

- [4.1 The build fails](#41-the-build-fails)
- [4.2 A page is a 404](#42-a-page-is-a-404)
- [4.3 An image is broken](#43-an-image-is-broken)
- [4.4 The layout jumps when an image loads](#44-the-layout-jumps-when-an-image-loads)
- [4.5 The favicon did not change](#45-the-favicon-did-not-change)
- [4.6 The contact form fails](#46-the-contact-form-fails)
- [4.7 The dashboard will not load](#47-the-dashboard-will-not-load)
- [4.8 A change appears on one page but not another](#48-a-change-appears-on-one-page-but-not-another)
- [4.9 Git and GitHub problems](#49-git-and-github-problems)
- [4.10 Error table](#410-error-table)

**Part 5 — Reference**

- [5.1 Status values](#51-status-values)
- [5.2 Categories and scopes](#52-categories-and-scopes)
- [5.3 File naming rules](#53-file-naming-rules)
- [5.4 Commit messages](#54-commit-messages)
- [5.5 Before you publish](#55-before-you-publish)
- [5.6 Every full path in one list](#56-every-full-path-in-one-list)

---

# Part 0 — Start here

## 0.1 What this website is

The website is a **static site**. That means:

- Every page is turned into plain HTML, CSS and a little JavaScript **before** anyone
  visits it.
- There is no server that builds a page when a visitor asks for one.
- There is no database and no visitor account.
- The files are hosted by **GitHub Pages**, a free static file host.

The tool that builds the pages is **Astro**. Astro reads the files in `src/`, follows
the rules in them, and writes finished pages into `dist/`.

Two things are separate from the website:

| Thing | What it is | Where it runs |
| --- | --- | --- |
| Contact form service | A small program that stores messages from the contact form | A Cloudflare Worker, outside this repository's build |
| Step assistant | A local question matcher that runs in the visitor's browser | Inside the page, no server |

Everything else is a file in this folder.

## 0.2 The three folders that matter

You will spend almost all your time in three folders.

| Folder | What is in it | Do you edit it? |
| --- | --- | --- |
| `src/` | The source of every page, the shared code, the styles and the content | Yes, all the time |
| `public/` | Files served exactly as they are: images, fonts, PDFs, favicons | Yes, when adding a file |
| `scripts/` | Programs that generate PDFs, brand files, share cards and checks | Rarely |

Three more folders exist, and you should leave them alone:

| Folder | What it is | Why not to edit it |
| --- | --- | --- |
| `dist/` | The finished site, written by the build | It is deleted and rebuilt every time |
| `node_modules/` | Downloaded libraries | It is not your code |
| `.astro/` | Astro's cache | It is rebuilt automatically |

### Inside `src/`

| Folder | What is in it |
| --- | --- |
| `src/pages/` | One file per page. The file name becomes the address. |
| `src/content/` | Markdown files: projects, devlog entries, policies, game documents |
| `src/components/` | Reusable pieces of a page: header, footer, cards, gallery |
| `src/layouts/` | The page shell that wraps every page (`Base.astro`) |
| `src/lib/` | Shared lists and helpers: links, commands, modules, team, roadmap |
| `src/styles/` | The CSS files |
| `src/data/` | Small JSON files: downloads, releases, categories |
| `src/assets/` | Images that Astro processes and optimises |

## 0.3 The 60-second loop

This is the whole job, every time.

1. **Open the project.** In VS Code: **File → Open Folder…** →
   `D:\NextStepStudios\next-step-studios-website`.
2. **Start the preview.** Open a terminal (**Terminal → New Terminal**) and run:

   ```powershell
   npm run dev
   ```

   Leave it running. It prints `http://localhost:4321/`.
3. **Open the page.** Go to `http://localhost:4321` in your browser.
4. **Find the file.** Press `Ctrl+P`, type part of the file name, press `Enter`.
5. **Change the text.** Change only the words between the tags or quotes.
6. **Save.** Press `Ctrl+S`. The browser updates by itself.
7. **Look at the page.** If it is right, go on.
8. **Build.** In a second terminal:

   ```powershell
   npm run build
   ```

   A good build ends with `Complete!` and no red text.
9. **Publish.** Commit and push. See [section 15](#15-publish-a-change).

If the preview shows a blank page or an error, read the terminal. The first red line
names the file and the line number.

## 0.4 Words used in this guide

You do not need to memorise these. Come back when a word is unclear.

| Word | What it means here |
| --- | --- |
| **Astro** | The program that builds the pages. It reads `src/` and writes `dist/`. |
| **Build** | The step that turns source files into the finished site. |
| **`dist/`** | The finished site. Generated. Never edit. |
| **Route** | The address of a page, for example `/projects`. |
| **Page file** | A file in `src/pages/`. Its name sets its route. |
| **Component** | A reusable piece of a page, such as the header. A file ending in `.astro`. |
| **Layout** | The shell around a page: `<head>`, header, footer, scripts. Here it is `Base.astro`. |
| **Frontmatter** | The block between two `---` lines at the top of a Markdown file. It holds settings such as the title and status. |
| **Markdown** | Plain text with simple symbols: `##` for a heading, `-` for a list, `**bold**`. |
| **Content collection** | A folder of Markdown files that Astro reads as data. Here: projects, devlog, policies, game documents. |
| **Schema** | The rules for frontmatter. If a value is not allowed, the build fails. |
| **Token** | A named colour or size in CSS, for example `--color-ink`. |
| **CSS** | The file that sets how things look. |
| **TypeScript** | JavaScript with types. Files ending in `.ts`. |
| **npm** | The tool that runs the project's commands. |
| **Git** | The tool that records versions of the files. |
| **Commit** | One saved record of your changes, with a message. |
| **Push** | Sending your commits to GitHub. |
| **Deploy** | GitHub building and publishing the site after a push. |
| **Generated file** | A file written by a script. Editing it is pointless. |
| **`public/`** | Files copied to the site exactly as they are. |
| **Slug** | The last part of an address, for example `privacy` in `/policies/bot/privacy`. |

## 0.5 The ten rules

1. **Edit the source, not `dist/`.**
2. **Change words, not code.** Keep tags, quotes, commas and braces exactly as they
   are.
3. **One change at a time.** Save, look, then continue.
4. **Run `npm run build` before you publish.** The preview can hide a broken link.
5. **Never commit `.env`, `node_modules/`, `dist/`, `.astro/` or `server-data/`.**
6. **Never invent a fact.** If something is not built, write “planned”.
7. **Do not type a number that is calculated.** Add or remove the item instead.
8. **Do not rename a file unless this guide says to.** The name is often the address.
9. **If the build fails, fix the cause.** Do not delete a file to make the error go
   away.
10. **When in doubt, undo with `Ctrl+Z` and compare with the example in this guide.**

---

# Part 1 — Common jobs

Each section below is one job. Every section has the same shape:

- **What this changes** — the result you will see.
- **The file** — the exact full path.
- **Steps** — what to do, in order.
- **Check it** — how to confirm it worked.
- **Common mistake** — the usual way this goes wrong.

---

## 1. Change text on a page

**What this changes:** a heading, a paragraph, a button label or a page title.

**The file:** the page file for that address. Find it in
[2.1 Every page at a glance](#21-every-page-at-a-glance).

Example: the About page is
`D:\NextStepStudios\next-step-studios-website\src\pages\about.astro`.

### Steps

1. Open the file with `Ctrl+P`.
2. Find the text with `Ctrl+F`.
3. Change only the words between the tags:

   ```astro
   <h1 class="display display--page">A small studio, described accurately.</h1>
   ```

   Change the sentence. Keep `<h1 class="display display--page">` and `</h1>`.
4. For a paragraph, change the words between `<p ...>` and `</p>`. If the paragraph
   contains a link, keep the `<a>` tags and change the words around them.
5. Save with `Ctrl+S`.
6. Look at the page in the preview.

### Change the browser tab title and the search description

Near the top of every page file there is a block like this:

```astro
<Base
  title="About"
  description="The studio, the operator and how it works."
  path="/about"
>
```

- `title` — the browser tab. The layout adds “— Next Step Studios”.
- `description` — the sentence search engines and link previews show. Keep it to one
  clear sentence.
- `path` — the address. **Do not change it** unless you are deliberately moving the
  page.

### Check it

- The page shows the new words.
- The browser tab shows the new title.
- `npm run build` passes.

### Common mistake

Changing text inside a `{...}` block, or inside a `class="..."`. Those are code, not
words. If the build fails after a text change, undo and look for a quote or brace you
moved.

---

## 2. Add a new page

**What this changes:** a new address on the site, for example `/support-hours`.

**The file you create:**
`D:\NextStepStudios\next-step-studios-website\src\pages\support-hours.astro`

The file name becomes the address. `support-hours.astro` gives `/support-hours`.

### Steps

1. In VS Code, right-click `src/pages` in the Explorer.
2. Choose **New File**.
3. Name it in lowercase, with hyphens, ending in `.astro`.
4. Paste this starter and change the marked parts:

   ```astro
   ---
   import Base from '../layouts/Base.astro';
   ---

   <Base
     title="Support hours"
     description="When the Next Step Studios support inbox is read."
     path="/support-hours"
   >
     <section class="page-head">
       <div class="container">
         <div class="page-head-stack">
           <p class="eyebrow">Support</p>
           <h1 class="display display--page">When we read messages.</h1>
           <p class="lede">
             Replace this with the real information. Do not promise a response time the
             studio cannot keep.
           </p>
         </div>
       </div>
     </section>

     <section class="section">
       <div class="container">
         <div class="prose">
           <h2>Heading</h2>
           <p>Your text goes here.</p>
         </div>
       </div>
     </section>
   </Base>
   ```

5. Save.
6. Open `http://localhost:4321/support-hours`.

### Add it to the menu

A new page is not in the menu by itself. See
[section 3](#3-change-the-menu-or-the-footer).

### Check it

- The address opens.
- `npm run build` passes.
- The page appears on `/sitemap` after a rebuild.

### Common mistake

Saving the file in the wrong folder. It must be directly inside `src/pages/`, not in
a subfolder, unless you want the subfolder in the address.

---

## 3. Change the menu or the footer

**What this changes:** the links in the top bar, the dropdown menus, the mobile menu
and the footer.

### The header

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\components\Header.astro`

Near the top there are three lists:

| List | What it controls |
| --- | --- |
| `navLinks` | The always-visible items: Home, Projects, Devlog, Commands |
| `navMenus` | The two dropdowns: **Studio** and **Community** |
| `navTail` | The last items: Policies, Contact |

Each entry looks like this:

```ts
{ href: '/about', label: 'About' },
```

### Add an item to a dropdown

1. Open `Header.astro`.
2. Find `navMenus`.
3. Find the group: `id: 'studio'` or `id: 'community'`.
4. Add one line before the closing `]`:

   ```ts
   { href: '/support-hours', label: 'Support hours' },
   ```

5. Keep the comma at the end.
6. Save.

The mobile menu is built from the same lists, so it updates too.

### Add an always-visible item

Add the same line to `navLinks` or `navTail`. Keep the list short. The desktop bar has
limited space. A new top-level item is best placed in a dropdown unless it is a main
destination.

### Remove an item

Delete the whole `{ href: ..., label: ... },` line. Do not delete the page file unless
you also want the address gone.

### The footer

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\components\Footer.astro`

The footer has its own lists: `studioLinks`, `referenceLinks` and `policyLinks`. Add or
remove entries the same way. The footer is not generated from the header, so a page can
appear in one and not the other. Keep that intentional.

### Check it

- The desktop dropdown shows the item.
- The ☰ menu on a narrow window shows the item.
- The link opens the right page.

### Common mistake

Forgetting the comma, or adding the item to the wrong group. Both are easy to see: the
build fails, or the item appears under the wrong heading.

---

## 4. Add or edit a project

**What this changes:** a card on `/projects`, the project's own page, and the featured
project on the home page.

**The folder:**
`D:\NextStepStudios\next-step-studios-website\src\content\projects\`

One Markdown file per project. The file name is the address:
`everworks.md` gives `/projects/everworks`.

### The frontmatter

```yaml
---
title: Everworks
tagline: A 2D incremental management game where the interface is the game.
status: In development
category: Games
summary: Two or three sentences for cards and page metadata.
featured: false
order: 6
cover: /images/project-everworks.webp
updated: 2026-12-08
---
```

| Field | What it does | Allowed values |
| --- | --- | --- |
| `title` | The name on the card and page | Any text |
| `tagline` | One line under the title | Any text |
| `status` | The badge and the filter | `In development`, `Prototype`, `Testing`, `Planned`, `On hold` |
| `category` | The filter group | `Discord bot`, `Games`, `Apps & tools`, `Website` |
| `summary` | Card text and page description | Two or three sentences |
| `featured` | Shows it on the home page | `true` or `false`. Only one project should be `true`. |
| `order` | Position in the list | A number. Lower comes first. |
| `cover` | The card image | A path starting with `/images/` |
| `updated` | The date the status was last checked | `YYYY-MM-DD` |

There is **no “Released” status**. If a project ships, that is a deliberate change to
the schema and the badge styles, not a casual edit.

### Add a project

1. Copy an existing file in `src/content/projects/`.
2. Rename it in lowercase with hyphens.
3. Change every frontmatter field.
4. Write the body below the second `---` using `##` headings and normal paragraphs.
5. Add a cover image if you have one. See [section 9](#9-replace-an-image).
6. Save and run `npm run build`.

### Check it

- The card appears on `/projects` with the right badge.
- The filters count it.
- `/projects/<file-name>` opens.
- If `featured: true`, the home page shows it.

### Common mistake

Using a category or status that is not in the list. The build fails with a schema
error. Copy the exact spelling from the table above.

---

## 5. Add or edit a devlog entry

**What this changes:** an entry on `/devlog`, its own page, its tag pages and the RSS
feed.

**The folder:**
`D:\NextStepStudios\next-step-studios-website\src\content\devlog\`

One Markdown file per entry. The file name is the address:
`my-entry.md` gives `/devlog/my-entry`.

### The frontmatter

```yaml
---
title: Entry title
date: 2026-12-09
summary: One or two sentences shown in the list.
tags: [website, release]
series: Building the website
---
```

| Field | What it does |
| --- | --- |
| `title` | The entry title |
| `date` | The date. Entries sort newest first. |
| `summary` | The line shown in the list and in search |
| `tags` | Creates `/devlog/tag/<tag>` pages |
| `series` | Optional. Entries in the same series link to each other. |

### Steps

1. Copy an existing entry.
2. Rename the file.
3. Change the frontmatter.
4. Write the body with `##` headings.
5. Save.

### Check it

- The entry is first in the list (newest date).
- Its page opens.
- Each tag page lists it.
- `/rss.xml` includes it.

### Common mistake

Changing an old entry's date to move it to the top. That rewrites history. Add a new
entry instead.

---

## 6. Add or edit a policy document

**What this changes:** a document on `/policies`, its own page, its Markdown, plain
text, print and PDF editions, and the downloads list.

**The folders:**

| Folder | Covers | Pages at | Count |
| --- | --- | --- | --- |
| `src/content/policies/bot/` | The Discord bot and its one server | `/policies/bot/<slug>` | 7 |
| `src/content/policies/website/` | This website | `/policies/website/<slug>` | 4 |

The two sets are separate on purpose. A bot document never applies to the website, and
the reverse is also true. Do not put a website document in the bot folder.

### The frontmatter

```yaml
---
title: Privacy Policy
shortTitle: Privacy
version: 0.2.0
docStatus: Draft for review
appliesTo: Next Step Bot
order: 2
summary: What the bot stores, why, and how long it keeps it.
plainSummary: A plain-language version shown above the full document.
updated: 2026-12-09
---
```

| Field | What it does |
| --- | --- |
| `title` | The full title |
| `shortTitle` | The short name in lists and navigation |
| `version` | The document version. Change it when the wording changes materially. |
| `docStatus` | `Current`, or `Draft for review`. Any value containing “draft” is treated as a draft. |
| `appliesTo` | What the document covers |
| `order` | Position in the list. Lower comes first. |
| `summary` | One or two sentences for cards and metadata |
| `plainSummary` | A short plain-language summary shown above the document. Maximum 600 characters. |
| `updated` | The date this version was recorded |

### Steps

1. Open the file, for example `src/content/policies/website/privacy.md`.
2. Change the frontmatter fields that changed.
3. Change the body below the second `---`. Use `##` headings and lists.
4. Save.
5. Run `npm run build`. The build regenerates the PDFs, the policy ZIP and the
   downloads catalogue.

### Add a new policy

1. Choose the folder.
2. Create a `.md` file with a lowercase, hyphenated name.
3. Copy the frontmatter from a neighbour and change every field.
4. Give it a unique `order` inside its set.
5. Write the body.
6. Run `npm run build`.

### Check it

- The document appears on `/policies` with the right scope and status.
- Its page opens at `/policies/<scope>/<slug>`.
- The PDF and text links work.
- The filter chips show the right counts.

### Common mistake

Writing “in force” or “effective” in `docStatus` when the document is not approved.
The site treats any value containing “draft” as a draft. Do not write “current” unless
it is current.

---

## 7. Add or edit a download

**What this changes:** an entry on `/downloads`.

There are two kinds of download, and they are edited in different places.

| Kind | Where it comes from | Edit it in |
| --- | --- | --- |
| Policy documents | Generated from `src/content/policies/` | The policy Markdown file |
| Everything else | A hand-written list | `src/data/downloads.json` |

Do not add a policy document to `downloads.json`. It would appear twice.

### The manual list

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\data\downloads.json`

Each item looks like this:

```json
{
  "slug": "privacy-policy",
  "title": "Privacy Policy",
  "summary": "The bot's privacy policy as a PDF.",
  "href": "/downloads/privacy-policy.pdf",
  "category": "documents",
  "platforms": ["any"],
  "kinds": ["document"],
  "version": "0.2.0",
  "size": "120 KB"
}
```

| Field | Rules |
| --- | --- |
| `slug` | Unique. It becomes `/downloads/print/<slug>`. |
| `title` | The name shown |
| `summary` | One sentence |
| `href` | A file in `public/downloads/`, or an external address |
| `category` | `documents`, `brand`, `games`, `apps`, `tools` or `media` |
| `platforms` | `windows`, `linux`, `macos`, `android` or `any` |
| `kinds` | `installer`, `archive`, `document`, `source` or `media` |
| `version` | Display text |
| `size` | Display text. It is not calculated. Check that it is right. |

### Steps

1. Open `src/data/downloads.json`.
2. Add one `{ ... }` block inside the list. Keep the commas between blocks.
3. Put the file in `public/downloads/` if it is a local file.
4. Save.
5. Run `npm run build`.

### Check it

- The entry appears on `/downloads`.
- The category chip counts it.
- The link opens the file or the external page.
- An empty category is fine. The page says so instead of inventing a file.

### Common mistake

A trailing comma after the last block. JSON does not allow it. The build fails.

---

## 8. Change the studio facts, email or links

### The studio facts

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\site.ts`

```ts
export const SITE = {
  name: 'Next Step Studios',
  operator: 'Candler Shaw',
  url: 'https://next-step-studios-official.github.io',
  contactEmail: 'nextstepstudiosofficial.contact@gmail.com',
  copyright: 'Copyright © 2026 Candler Shaw. All rights reserved. Developed under the name Next Step Studios.',
  docsRepoUrl: 'https://github.com/Next-Step-Studios-Official/bot-documentation',
} as const;
```

| Field | Where it appears |
| --- | --- |
| `name` | Header, footer, page titles, structured data |
| `operator` | About, footer, Press & brand |
| `url` | Canonical address. The deploy workflow overrides it. |
| `contactEmail` | Contact page, footer, policy pages |
| `copyright` | Footer, generated documents, project pages |
| `docsRepoUrl` | The GitHub mirror of the policy documents |

Change a value, save, and every page follows. Do not type the email address into a
page by hand.

### The official links

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\links.ts`

This file drives `/links`, the footer's social block, the structured data and the
“official links” references across the site.

An entry looks like this:

```ts
{
  id: 'threads',
  name: 'Threads',
  section: 'social',
  type: 'link',
  description: 'Follow Next Step Studios on Threads.',
  url: 'https://www.threads.net/@nextstepstudiosofficial',
  accent: '#000000',
  enabled: true,
},
```

- `id` must be unique.
- `enabled: false` hides the entry without deleting it. Use this for an account that
  does not exist yet.
- Never invent a URL. If there is no account, leave it disabled.

### The Discord invite and channels

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\discord.ts`

- `DISCORD.inviteUrl` — the permanent invite. While empty, the invite is omitted.
- `DISCORD.channels` — channel ids. An empty id becomes `null`, and the link is
  omitted rather than shown dead.

Channel ids are long numbers. To copy one: Discord → **Settings → Advanced → Developer
Mode**, right-click the channel, **Copy Channel ID**. Do not guess.

### Check it

- `/about`, `/contact`, `/links` and the footer show the new value.
- `npm run build` passes.

### Common mistake

Changing the email in one page and not in `site.ts`. Search the whole project with
`Ctrl+Shift+F` for the old address to find leftovers.

---

## 9. Replace an image

### The home hero

**The file:** `D:\NextStepStudios\next-step-studios-website\public\images\hero.webp`
**Markup:** `src/pages/index.astro`

1. Export the new image as WebP, **1392 × 752** pixels.
2. Replace `public/images/hero.webp` with the new file. Keep the name.
3. If the size is different, change `width` and `height` in `index.astro`:

   ```astro
   <img src="/images/hero.webp" alt="" width="1392" height="752" fetchpriority="high" decoding="async" />
   ```

4. Run `npm run build`.

The hero is decoration, so `alt=""` is correct. Do not put the studio name in the alt
text. The heading already says it.

### Project covers

**Files:** `public/images/project-*.webp`
**Content:** `src/content/projects/*.md`
**Markup:** `src/components/ProjectCard.astro` and `src/pages/projects/[slug].astro`

Current covers are **1100 × 594**. Each project's frontmatter has:

```yaml
cover: /images/project-bot.webp
```

Replace the file with the same name, or change the `cover:` path. If the size changes,
update `width` and `height` in both files above.

### The two page banners

**Files:** `src/assets/banners/links.jpg`, `src/assets/banners/support.jpg`
**Markup:** `src/pages/links.astro`, `src/pages/contact.astro`
**Generator:** `scripts/make-banners.mjs`

These are generated from the logo by `npm run banners`. Current sizes:

- `links.jpg` — **1600 × 618**
- `support.jpg` — **1600 × 894**

To change the composition, edit the coordinates in `scripts/make-banners.mjs`, then
run `npm run banners`.

### General image rules

- WebP for photographs. JPEG for flat graphics. PNG only when transparency matters.
- Do not upscale. A 600 px image stretched to 1392 px looks soft.
- Keep the aspect ratio unless you are deliberately changing the layout.
- Compress before committing. A hero over about 300 KB is too heavy.
- A path starting with `/` is relative to `public/`.
- GitHub Pages is case-sensitive. `Hero.webp` and `hero.webp` are different files.

### Check it

- The image is sharp, not stretched and not cropped.
- The page does not jump while loading.
- `npm run build` passes.

### Common mistake

Replacing the file but leaving the old `width` and `height`. The browser reserves the
wrong space and the page jumps.

---

## 10. Change colours, fonts or spacing

**The files:**

| File | What it holds |
| --- | --- |
| `src/styles/global.css` | Base styles, dark colours, layout |
| `src/styles/theme.css` | Light-mode colours |
| `src/styles/pages.css` | Page-specific layout |
| `src/styles/editorial.css` | Long-form document styling |
| `src/styles/print.css` | Print and PDF layout |

### Change a colour

1. Open `src/styles/global.css`.
2. Find the token at the top, for example:

   ```css
   --color-ink: #e8ecf4;
   ```

3. Change the value.
4. Open `src/styles/theme.css` and change the matching light-mode value.
5. Save and look at both themes. The sun/moon button switches them.

Use an existing token. Do not paste a raw colour into a page.

### Change a font

Fonts are self-hosted from `@fontsource` packages. The names are set in
`src/styles/global.css`:

```css
--font-sans: 'Inter Variable', system-ui, sans-serif;
--font-display: 'Space Grotesk Variable', system-ui, sans-serif;
--font-mono: 'JetBrains Mono Variable', ui-monospace, monospace;
```

Changing the font family means adding a package, importing it and changing the token.
That is a code change, not a text change. Ask before doing it.

### Check it

- Both themes look right.
- Text is readable on every background.
- `npm run build` passes.

### Common mistake

Changing a dark colour and forgetting the light one. The page looks broken in light
mode. Also: a misspelled `var(--colour-ink)` does not raise an error. It silently does
nothing. Check the spelling.

---

## 11. Edit the roadmap, changelog, FAQ or glossary

### Roadmap

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\roadmap.ts`

Each item has a title, a status, a summary, a few points and an optional link. Use the
existing status values. Do not describe planned work as shipped.

### Changelog

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\changelog.ts`

Entries are historical. Add a new entry at the top. Do not rewrite old entries to match
the current site.

An entry looks like this:

```ts
{
  date: '2026-12-09',
  version: '3.18',
  title: 'Short title',
  summary: 'One sentence about the change.',
  changes: [
    'First change.',
    'Second change.',
  ],
},
```

### FAQ

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\faq.ts`

Each item is a question and an answer. Keep answers short and true. If an answer
mentions a feature, make sure the feature exists.

### Glossary

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\glossary.ts`

Each term has a name, a definition and optional links. The command count in the “slash
command” definition is calculated. Do not type a fixed number.

### Check it

- The page shows the new item in the right place.
- Counts that depend on the list changed with it.
- `npm run build` passes.

### Common mistake

Adding a changelog entry at the bottom. New entries go at the top.

---

## 12. Edit the team list

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\contributors.ts`

An entry looks like this:

```ts
{
  handle: '@contributor-1',
  name: 'Optional full name',
  role: 'Art and UI',
  focus: 'What this person actually works on.',
},
```

| Field | Rule |
| --- | --- |
| `handle` | The public Discord username. Keep the `@`. |
| `name` | Optional. Use it only if the person wants their full name shown. |
| `role` | Two or three words |
| `focus` | One sentence |

When every entry is a real, confirmed person, change:

```ts
export const CONTRIBUTORS_CONFIRMED = false;
```

to `true`. Until then, About and Team show a “being confirmed” notice.

### Check it

- `/about`, `/team`, the footer and `/press` show the same people.
- The count in the sentences matches the list.
- `npm run build` passes.

### Common mistake

Changing the count by hand. The count is calculated from the list. Add or remove a
person instead.

---

## 13. Edit the bot commands and modules

These lists describe the Discord bot. They are kept in step with the bot by hand. The
website does not read the bot's files.

### Commands

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\commands.ts`

A command in the source:

```ts
{ name: 'ping', group: 'utilities', description: 'Check the bot’s response time.' },
```

A planned command belongs in `PLANNED_COMMANDS`, not `COMMANDS`. The site counts only
`COMMANDS` as existing. Keep `group` equal to one of the ids in `COMMAND_GROUPS`.

### Modules

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\lib\modules.ts`

```ts
{
  id: 'tickets',
  name: 'Support tickets',
  group: 'Community operations',
  summary: 'One or two sentences.',
  status: 'testing',
  commands: ['/ticket-panel', '/create'],
  note: 'Transcripts unverified',
}
```

Statuses: `tested`, `testing`, `wip`, `planned`, `not-implemented`. Do not mark a
module `tested` unless it was confirmed in the server.

### Check it

- `/commands` and `/modules` show the new item.
- The counts changed with it.
- `npm run build` passes.

### Common mistake

Editing a sentence that contains a count. Change the list, not the sentence.

---

## 14. Edit the NOVA OS page

**The file:**
`D:\NextStepStudios\next-step-studios-website\src\pages\nova.astro`

This page describes the operating system project. It is one file. All the text is
inside it.

The page has four lists at the top of the file:

| List | What it holds |
| --- | --- |
| `bootChain` | The boot steps that were seen working |
| `notBuilt` | The work that does not exist yet |
| `nextPhases` | The six planned phases |
| `platform` | The platform facts table |

### Change a boot step

1. Open `nova.astro`.
2. Find `bootChain`.
3. Change the `step` or `detail` text of one entry.
4. Save.

The page numbers the steps automatically. Do not type “Step 1” into the text.

### Change the status

The badge is set in one place:

```astro
<StatusBadge status="In development" />
```

The allowed values are in [5.1](#51-status-values). Do not invent a new one.

### When the kernel does more

When a new milestone is verified, add a step to `bootChain` and remove the matching
item from `notBuilt`. When a phase is finished, move it out of `nextPhases`. Keep the
page honest: “Implemented” and “Verified” are different words, and the page says so.

### Check it

- `/nova` shows the change.
- The Studio menu still opens the page.
- `npm run build` passes.

### Common mistake

Adding a claim that was not tested. The page says “seen in QEMU” on purpose. Do not
change that sentence until it is true.

---

## 15. Publish a change

**What this does:** sends your commits to GitHub. GitHub then builds the site and
publishes it.

### Steps

1. Save every file.
2. Run the build:

   ```powershell
   npm run build
   ```

   Wait for `Complete!`.
3. Open **Source Control** in VS Code (`Ctrl+Shift+G`).
4. Look at the list of changed files. If `.env`, `node_modules`, `dist`, `.astro` or
   `server-data` appears, stop and check `.gitignore`.
5. Stage the files that belong to this change. Click the `+` next to each one.
6. Write a short message, for example `Add support hours page`.
7. Click **Commit**.
8. Click **Sync Changes** (or **Push**).
9. Open the repository's **Actions** tab on GitHub.
10. Wait for the green check.
11. Open the live page. Hard-refresh with `Ctrl+F5` if an image looks old.

Only `main` publishes. A push to another branch runs no deployment.

### Check it

- The Actions run is green.
- The live page shows the change.
- The local preview and the live site agree.

### Common mistake

Committing `dist/`. It is generated, it is large, and it is ignored on purpose. If it
appears in Source Control, `.gitignore` was changed.

---

# Part 2 — The full directory

This part lists every page and every file you can edit. Use it to find a file, or to
check what a file controls before you change it.

All paths are relative to:

```text
D:\NextStepStudios\next-step-studios-website
```

## 2.1 Every page at a glance

A **page file** is a file in `src/pages/`. Its name sets its address. Files in square
brackets, such as `[slug]`, are placeholders: one file serves many addresses.

| Address | File | What it is |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Home page |
| `/404` | `src/pages/404.astro` | Page not found |
| `/about` | `src/pages/about.astro` | The studio |
| `/changelog` | `src/pages/changelog.astro` | What changed, version by version |
| `/commands` | `src/pages/commands.astro` | Every bot command |
| `/contact` | `src/pages/contact.astro` | Contact form and email |
| `/devlog` | `src/pages/devlog/index.astro` | All devlog entries |
| `/devlog/<slug>` | `src/pages/devlog/[slug].astro` | One devlog entry |
| `/devlog/tag/<tag>` | `src/pages/devlog/tag/[tag].astro` | Entries with one tag |
| `/docs/places-left-behind` | `src/pages/docs/places-left-behind/index.astro` | Game documentation hub |
| `/docs/places-left-behind/<slug>` | `src/pages/docs/places-left-behind/[slug].astro` | One game document |
| `/downloads` | `src/pages/downloads/index.astro` | Everything downloadable |
| `/downloads/print/<slug>` | `src/pages/downloads/print/[slug].astro` | Print layout of one download |
| `/faq` | `src/pages/faq.astro` | Questions and answers |
| `/glossary` | `src/pages/glossary.astro` | Terms defined |
| `/links` | `src/pages/links.astro` | Every official link |
| `/modules` | `src/pages/modules/index.astro` | Bot modules |
| `/modules/<id>` | `src/pages/modules/[id].astro` | One bot module |
| `/nova` | `src/pages/nova.astro` | NOVA OS, the operating system project |
| `/now` | `src/pages/now.astro` | What is being worked on now |
| `/policies` | `src/pages/policies/index.astro` | Policy hub with filters |
| `/policies/<scope>/<slug>` | `src/pages/policies/[scope]/[slug].astro` | One policy document |
| `/policies/versions/<slug>` | `src/pages/policies/versions/[slug].astro` | Version history of one policy |
| `/press` | `src/pages/press.astro` | Press kit and brand files |
| `/projects` | `src/pages/projects/index.astro` | All projects |
| `/projects/<slug>` | `src/pages/projects/[slug].astro` | One project |
| `/roadmap` | `src/pages/roadmap.astro` | What is next |
| `/search` | `src/pages/search.astro` | Full-text search |
| `/sitemap` | `src/pages/sitemap/index.astro` | Every page in one list |
| `/stack` | `src/pages/stack.astro` | What the site and bot are built with |
| `/status` | `src/pages/status.astro` | Current state of everything |
| `/step` | `src/pages/step.astro` | How the Step assistant works |
| `/team` | `src/pages/team.astro` | The people |
| `/trust` | `src/pages/trust.astro` | Trust centre |

### Files that produce data, not pages

These files in `src/pages/` produce JSON, text or XML. They have no visible page.

| Address | File | What it produces |
| --- | --- | --- |
| `/assistant-facts.json` | `src/pages/assistant-facts.json.ts` | The facts the Step assistant reads |
| `/search-index.json` | `src/pages/search-index.json.ts` | The search index |
| `/data/commands.json` | `src/pages/data/commands.json.ts` | Commands as JSON |
| `/data/modules.json` | `src/pages/data/modules.json.ts` | Modules as JSON |
| `/data/policies.json` | `src/pages/data/policies.json.ts` | Policies as JSON |
| `/data/projects.json` | `src/pages/data/projects.json.ts` | Projects as JSON |
| `/downloads/<key>.md` | `src/pages/downloads/[file].ts` | One policy as a Markdown file |
| `/downloads/<key>.txt` | `src/pages/downloads/[slug].txt.ts` | One policy as plain text |
| `/downloads/all.md` | `src/pages/downloads/all.md.ts` | Every policy in one file |
| `/og` | `src/pages/og.astro` | Share-card preview page |
| `/palette-index.json` | `src/pages/palette-index.json.ts` | The Ctrl+K destination list |
| `/policies/rss.xml` | `src/pages/policies/rss.xml.ts` | Policy RSS feed |
| `/robots.txt` | `src/pages/robots.txt.ts` | Crawler rules |
| `/rss.xml` | `src/pages/rss.xml.ts` | Devlog RSS feed |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Machine sitemap |

### Addresses that redirect

These are set in `astro.config.mjs`, not in a page file.

| Old address | Goes to |
| --- | --- |
| `/social` | `/links` |
| `/brand` | `/press#guidelines` |
| `/archive` | `/press#archive` |
| `/website-privacy` | `/policies/website/privacy` |
| `/policies/bot` | `/policies#bot` |
| `/policies/website` | `/policies#website` |
| `/policies/game` | `/docs/places-left-behind` |
| `/projects/first-game` | `/projects/places-left-behind` |

---

## 2.2 The home page

### `/` — Home

**File:** `src/pages/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\index.astro`

**What it shows:**

- The hero: big heading, one paragraph, three buttons and the hero image.
- A small status panel on the right, with a live clock.
- A row of five numbers (projects, policies, links, devlog entries, commands).
- A moving strip of short facts.
- The featured project.
- The three newest devlog entries.
- A policies panel.
- A closing contact panel.

**What you edit here:** the hero heading and paragraph, the button labels, the panel
labels, and the closing text. The numbers are calculated. Do not type them.

**Where the data comes from:**

| Part | Source |
| --- | --- |
| Featured project | The project with `featured: true` |
| Devlog list | The three newest files in `src/content/devlog/` |
| Policy count | `src/content/policies/` |
| Command count | `src/lib/commands.ts` |
| Link count | `src/lib/links.ts` |

**The hero image:** `public/images/hero.webp`, 1392 × 752. See
[section 9](#9-replace-an-image).

---

## 2.3 Projects pages

### `/projects` — Projects list

**File:** `src/pages/projects/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\projects\index.astro`

**What it shows:** every project as a card, with a search box, status chips, category
chips and a sort menu. The chosen filters are kept in the address, so a filtered view
can be linked.

**What you edit here:** the page heading, the lede paragraph and the note under the
list. The cards come from `src/content/projects/`.

**Do not edit:** the counts in the chips. They are calculated.

### `/projects/<slug>` — One project

**File:** `src/pages/projects/[slug].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\projects\[slug].astro`

The square brackets are part of the real file name. Type them exactly.

**What it shows:** the title, tagline, status badge, category, the cover or gallery,
the project body, and a closing panel.

**What you edit here:** the shared closing panel, and the special blocks for the bot,
Places Left Behind and Everworks. The body text lives in the Markdown file, not here.

**Special blocks in this file:**

| Block | Shows when |
| --- | --- |
| `EverworksDownloads` | The project is `everworks` |
| Places documentation callout | The project is `places-left-behind` |
| Module register | The project is `next-step-bot` |

---

## 2.4 Devlog pages

### `/devlog` — Devlog list

**File:** `src/pages/devlog/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\devlog\index.astro`

**What it shows:** every entry, newest first, with its date, summary and tags.

**What you edit here:** the heading and the lede. The entries come from
`src/content/devlog/`.

### `/devlog/<slug>` — One entry

**File:** `src/pages/devlog/[slug].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\devlog\[slug].astro`

**What it shows:** the entry, its date, its tags, links to the rest of its series, and
a closing panel.

**What you edit here:** the shared closing panel. The entry text lives in the Markdown
file.

### `/devlog/tag/<tag>` — One tag

**File:** `src/pages/devlog/tag/[tag].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\devlog\tag\[tag].astro`

**What it shows:** every entry with that tag. Tag pages are created automatically from
the `tags:` line in each entry. You never create one by hand.

---

## 2.5 Policy pages

### `/policies` — Policy hub

**File:** `src/pages/policies/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\policies\index.astro`

**What it shows:** every policy document in both scopes, with a search box, scope chips
and a current/draft filter. The chosen values are kept in the address.

**What you edit here:** the heading, the lede, the scope descriptions and the
“Future products” note.

**Do not edit:** the counts in the chips. They are calculated from the documents.

### `/policies/<scope>/<slug>` — One policy

**File:** `src/pages/policies/[scope]/[slug].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\policies\[scope]\[slug].astro`

**What it shows:** the document, its version, its status, the plain-language summary,
the download links and the GitHub mirror link for bot documents.

**What you edit here:** the layout and the labels. The document text lives in
`src/content/policies/`.

### `/policies/versions/<slug>` — Version history

**File:** `src/pages/policies/versions/[slug].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\policies\versions\[slug].astro`

**What it shows:** the recorded snapshots of one document. Snapshots are created by
`npm run snapshot`. Run that only when a version is being archived, not on every edit.

---

## 2.6 Places Left Behind documentation pages

These pages are generated from the game's own repository. Do not edit the generated
copies by hand.

### `/docs/places-left-behind` — Documentation hub

**File:** `src/pages/docs/places-left-behind/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\docs\places-left-behind\index.astro`

**What it shows:** every game document, grouped by category, with its status and
source version.

**What you edit here:** the heading, the lede and the source record panel.

### `/docs/places-left-behind/<slug>` — One game document

**File:** `src/pages/docs/places-left-behind/[slug].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\docs\places-left-behind\[slug].astro`

**What it shows:** one document, its source path, its commit and its status.

**The documents themselves:** `src/content/places-left-behind-docs/`. These are copies.
Refresh them with:

```powershell
npm run docs:sync -- "C:\Users\Panda\Documents\CustomGames\Places Left Behind"
```

The full workflow is in `PLACES_LEFT_BEHIND_EDITING.md`.

---

## 2.7 Downloads pages

### `/downloads` — Download catalogue

**File:** `src/pages/downloads/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\downloads\index.astro`

**What it shows:** every download, with category chips and platform, type and search
filters.

**What you edit here:** the heading, the lede and the category descriptions.

**Where the entries come from:**

| Kind | Source |
| --- | --- |
| Policy documents | `src/content/policies/` (generated) |
| Everything else | `src/data/downloads.json` |
| GitHub releases | `src/data/releases.json` (generated) |

### `/downloads/print/<slug>` — Print layout

**File:** `src/pages/downloads/print/[slug].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\downloads\print\[slug].astro`

**What it shows:** one document laid out for printing. It is generated from the same
Markdown as the page and the PDF.

---

## 2.8 Bot pages

### `/commands` — Command reference

**File:** `src/pages/commands.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\commands.astro`

**What it shows:** every slash command, grouped by area, with a note where something
is unverified.

**What you edit here:** the heading, the lede and the group descriptions. The commands
come from `src/lib/commands.ts`.

### `/modules` — Module register

**File:** `src/pages/modules/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\modules\index.astro`

**What it shows:** every bot module, grouped, with its status and commands.

**What you edit here:** the heading and the lede. The modules come from
`src/lib/modules.ts`.

### `/modules/<id>` — One module

**File:** `src/pages/modules/[id].astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\modules\[id].astro`

**What it shows:** one module, its status, its commands and its data notes.

---

## 2.9 Studio pages

### `/about` — About

**File:** `src/pages/about.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\about.astro`

**What it shows:** what the studio is, who runs it, how it works, and what it does not
do. The operator name and email come from `src/lib/site.ts`.

### `/team` — Team

**File:** `src/pages/team.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\team.astro`

**What it shows:** the operator and the contributors, with what each one works on. The
list comes from `src/lib/contributors.ts`.

### `/now` — Now

**File:** `src/pages/now.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\now.astro`

**What it shows:** a dated snapshot of current work, plus what has not started. The
entries are written inside this file. Update the date when you update the content.

### `/press` — Press and brand

**File:** `src/pages/press.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\press.astro`

**What it shows:** press boilerplate, quick facts, every logo file, the palette, type
guidance, usage rules, the retired mark and the brand kit download.

**What you edit here:** the facts and the wording. The logo files are generated. See
[3.5](#35-regenerate-the-brand-banners-and-share-cards).

---

## 2.10 Reference pages

### `/roadmap` — Roadmap

**File:** `src/pages/roadmap.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\roadmap.astro`

**What it shows:** the studio's work, grouped by status. The items come from
`src/lib/roadmap.ts`.

### `/changelog` — Changelog

**File:** `src/pages/changelog.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\changelog.astro`

**What it shows:** every recorded change, newest first. The entries come from
`src/lib/changelog.ts`.

### `/status` — Status

**File:** `src/pages/status.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\status.astro`

**What it shows:** a live panel that reads the bot's status file, plus a build-time
table of the site's own state.

**What you edit here:** the rows in the lower table. The live panel reads
`public/status.json`. See [3.7](#37-the-live-status-feed).

### `/stack` — Stack

**File:** `src/pages/stack.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\stack.astro`

**What it shows:** what the website and the bot are built with, and what is absent by
design. The lists are inside this file.

### `/faq` — FAQ

**File:** `src/pages/faq.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\faq.astro`

**What it shows:** questions and answers. The answers come from `src/lib/faq.ts`.

### `/glossary` — Glossary

**File:** `src/pages/glossary.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\glossary.astro`

**What it shows:** terms defined in plain language. The terms come from
`src/lib/glossary.ts`.

### `/trust` — Trust centre

**File:** `src/pages/trust.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\trust.astro`

**What it shows:** the pages that answer “is this safe?”: policies, security, data
requests, status and how to check the claims.

### `/links` — Official links

**File:** `src/pages/links.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\links.astro`

**What it shows:** every official account and space, in sections. The entries come from
`src/lib/links.ts`.

---

## 2.11 System pages

### `/search` — Search

**File:** `src/pages/search.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\search.astro`

**What it shows:** a search box and results. It reads `/search-index.json` in the
browser. No query leaves the page.

### `/step` — How Step works

**File:** `src/pages/step.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\step.astro`

**What it shows:** what the assistant can answer, how it handles a question, and why it
is local only. See [3.4](#34-the-step-assistant).

### `/sitemap` — Sitemap page

**File:** `src/pages/sitemap/index.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\sitemap\index.astro`

**What it shows:** every page on the site, grouped. It is built from the routes, so a
new page appears without an edit.

### `/404` — Page not found

**File:** `src/pages/404.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\404.astro`

**What it shows:** the message for an address that does not exist, with links back.

### `/og` — Share card preview

**File:** `src/pages/og.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\pages\og.astro`

**What it shows:** a preview of the share cards. The cards themselves are generated
into `public/og/` by `npm run og`.

---

## 2.12 Content folders

These folders hold Markdown files. Astro reads them as data. The rules for each one
are in `src/content.config.ts`.

| Folder | Collection | One file is | Address |
| --- | --- | --- | --- |
| `src/content/projects/` | `projects` | One project | `/projects/<file-name>` |
| `src/content/devlog/` | `devlog` | One devlog entry | `/devlog/<file-name>` |
| `src/content/policies/bot/` | `policies` | One bot policy | `/policies/bot/<file-name>` |
| `src/content/policies/website/` | `policies` | One website policy | `/policies/website/<file-name>` |
| `src/content/places-left-behind-docs/` | `placesDocs` | One game document (generated copy) | `/docs/places-left-behind/<file-name>` |

### The rules file

**File:** `src/content.config.ts`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\content.config.ts`

This file defines what each frontmatter field may contain. If a value is not allowed,
the build stops with a schema error. That is the guard that keeps the site honest.

| Collection | Required fields |
| --- | --- |
| `projects` | `title`, `tagline`, `status`, `category`, `summary` |
| `devlog` | `title`, `date`, `summary` |
| `policies` | `title`, `shortTitle`, `version`, `docStatus`, `appliesTo`, `summary`, `plainSummary`, `updated` |
| `placesDocs` | `title`, `version`, `docStatus`, `summary`, `sourceId`, `sourcePath`, `category`, `sourceCommit` |

**Do not add a new status or category** without changing this file and the badge
styles. The build will reject it otherwise.

### The game documents are copies

`src/content/places-left-behind-docs/` is written by `npm run docs:sync`. It reads the
game repository and copies its documents. Do not edit these files by hand: the next
sync overwrites them. Edit the document in the game repository, then sync.

---

## 2.13 Shared modules in src/lib

These files hold lists and helpers used by several pages. Change the list here, and
every page follows.

| File | What it holds | Used by |
| --- | --- | --- |
| `src/lib/site.ts` | Studio name, operator, email, canonical URL, copyright | Header, footer, policies, documents |
| `src/lib/links.ts` | Official links and social accounts | `/links`, footer, structured data |
| `src/lib/discord.ts` | Invite URL and channel ids | Contact, links, footer |
| `src/lib/commands.ts` | Slash commands and groups | `/commands`, home, modules, search |
| `src/lib/modules.ts` | Bot modules and statuses | `/modules`, project page, search |
| `src/lib/contributors.ts` | Team list and counts | `/about`, `/team`, footer, `/press` |
| `src/lib/roadmap.ts` | Roadmap items | `/roadmap`, home, search |
| `src/lib/changelog.ts` | Changelog entries | `/changelog` |
| `src/lib/faq.ts` | Questions and answers | `/faq`, search |
| `src/lib/glossary.ts` | Terms and definitions | `/glossary`, search |
| `src/lib/documents.ts` | Policy scopes, paths, download keys, file bodies | Policy pages, downloads, versions |
| `src/lib/placesDocs.ts` | Game document categories, statuses, paths, counts | Game documentation pages |
| `src/lib/assistant.ts` | Step's matching, topics and starters | Assistant, `/step` |
| `src/lib/palette.ts` | The Ctrl+K destination list | Command palette |
| `src/lib/status.ts` | Status feed address and timings | `/status` |
| `src/lib/words.ts` | Number-to-word helper | Home, projects |

### The two helpers you will see in page files

- `policyPath(id)` — turns a policy file id into its address.
- `downloadKey(id)` — turns a policy file id into its download file name. Bot
documents keep their plain name; other scopes get a prefix, so two documents called
“privacy” cannot collide.

Do not rename these helpers. Many pages call them.

---

## 2.14 Components

A component is a reusable piece of a page. You edit it once and every page that uses
it changes.

| File | What it is | Used on |
| --- | --- | --- |
| `src/layouts/Base.astro` | The page shell: `<head>`, metadata, header, footer, scripts | Every page |
| `src/components/Header.astro` | Top bar, dropdowns, mobile menu, theme button | Every page |
| `src/components/Footer.astro` | Footer navigation, contact, copyright | Every page |
| `src/components/Breadcrumbs.astro` | The small path above a detail page title | Policy, project, module, devlog pages |
| `src/components/StatusBadge.astro` | The coloured status badge | Projects, NOVA OS |
| `src/components/ProjectCard.astro` | One project card | `/projects`, home |
| `src/components/ProjectGallery.astro` | Picture gallery with thumbnails and a viewer | Project pages with a gallery |
| `src/components/EverworksDownloads.astro` | The Everworks download block | The Everworks project page |
| `src/components/Assistant.astro` | The floating Step button and panel | Every page |
| `src/components/CommandPalette.astro` | The `Ctrl+K` jump menu | Every page |
| `src/components/Shortcuts.astro` | The keyboard shortcut sheet | Every page |
| `src/components/DraftNotice.astro` | The draft warning box | Policy pages |
| `src/components/PlacesDocNotice.astro` | The source notice for game documents | Game document pages |

### The page shell

**File:** `src/layouts/Base.astro`
**Full path:** `D:\NextStepStudios\next-step-studios-website\src\layouts\Base.astro`

This file sets the browser tab title, the description, the share image, the favicons,
the structured data and the list of pages in the `Ctrl+K` menu.

**If you add a page and want it in `Ctrl+K`,** add one line to the list in
`src/lib/palette.ts`. That is optional. The page works without it. The list is served
once from `/palette-index.json` and loaded when the palette opens, so it is not copied
into every page.

---

## 2.15 Styles

| File | What it holds | Edit it when |
| --- | --- | --- |
| `src/styles/global.css` | Base styles, dark colours, layout, shared classes | Changing a colour, spacing or shared block |
| `src/styles/theme.css` | Light-mode colours | Changing a colour (always with `global.css`) |
| `src/styles/pages.css` | Page-specific layout and touch targets | Changing a page layout |
| `src/styles/editorial.css` | Long-form document styling | Changing how policies and docs read |
| `src/styles/print.css` | Print and PDF layout | Changing a printed document |

### Classes you will see in page files

| Class | What it does |
| --- | --- |
| `container` | Centres content and sets the page width |
| `page-head` | The top block of a page |
| `page-head-stack` | Stacks the eyebrow, heading and lede |
| `eyebrow` | The small label above a heading |
| `display display--page` | The large page heading |
| `lede` | The intro paragraph |
| `meta-bar` | The row of small facts under a heading |
| `section` | A vertical block with spacing |
| `section--flush` | A section with no top spacing |
| `section-head` | A heading row with an optional label on the right |
| `section-title` | A section heading |
| `section-sub` | A section intro paragraph |
| `panel` | A bordered box |
| `panel--pad` | A panel with inner padding |
| `card-grid` | A responsive grid of cards |
| `split` | Two columns that stack on a narrow screen |
| `prose` | Long-form text with correct spacing |
| `label` | A small uppercase label |
| `status status--dev` | A status badge (see [5.1](#51-status-values)) |
| `btn`, `btn-primary` | A button |
| `text-link` | An inline link |
| `sr-only` | Text for screen readers only |

### The theme rule

Dark colours are defined once in `global.css`. `theme.css` restates every colour for
light mode. If you change one, change the other.

A misspelled token such as `var(--colour-ink)` does not raise an error. It quietly does
nothing. Check the spelling.

### The scoped-style rule

Astro adds a hidden attribute to elements it renders. Elements created later by
JavaScript do not get it, so a normal style rule skips them. Use `:global(...)` inside
a rendered wrapper, as the status strip and the search suggestions do. Otherwise the
style silently does nothing.

---

## 2.16 Data files

| File | What it holds | Generated? |
| --- | --- | --- |
| `src/data/downloads.json` | Hand-written download entries | No. Edit it. |
| `src/data/releases.json` | GitHub releases | Yes, by `npm run releases` |
| `src/data/brand-assets.json` | The list of generated brand files | Yes, by `npm run brand` |
| `src/data/places-left-behind-categories.json` | Game document categories | No. Edit with care. |
| `src/data/places-left-behind-docs-source.json` | The game repository, commit and sync date | Yes, by `npm run docs:sync` |
| `src/data/policy-snapshots/` | Recorded policy versions | Yes, by `npm run snapshot` |

---

## 2.17 Public folders

Files in `public/` are copied to the site exactly as they are. They are not processed
or renamed.

| Folder | What is in it | Generated? |
| --- | --- | --- |
| `public/images/` | The hero and project covers | No. You add these. |
| `public/fonts/` | The self-hosted font files | No |
| `public/brand/` | Logo files, favicons, the brand ZIP | Yes, by `npm run brand` |
| `public/downloads/` | Policy PDFs, the cheatsheet, the policy ZIP | Yes, by the build |
| `public/og/` | Share cards | Yes, by `npm run og` |
| `public/.well-known/` | Small verification files | No |
| `public/status.json` | The bot's last status write | Yes, by the bot |

**Do not edit** anything in `public/brand/`, `public/downloads/` or `public/og/`. The
next build replaces it.

---

## 2.18 Scripts and commands

### The scripts

| File | What it does | Run it with |
| --- | --- | --- |
| `scripts/fetch-releases.mjs` | Reads GitHub releases into `releases.json` | `npm run releases` |
| `scripts/verify-content.mjs` | Refuses to build if internal material leaked into content | `npm run build` |
| `scripts/make-pdfs.mjs` | Builds the policy PDFs | `npm run pdfs` |
| `scripts/make-cheatsheet.mjs` | Builds the command cheatsheet | `npm run cheatsheet` |
| `scripts/make-brand-zip.mjs` | Builds the brand ZIP | `npm run brand:zip` |
| `scripts/make-policy-zip.mjs` | Builds the policy ZIP | `npm run policies:zip` |
| `scripts/make-brand-assets.mjs` | Builds the logo matrix, favicons and manifest | `npm run brand` |
| `scripts/make-banners.mjs` | Builds the two page banners | `npm run banners` |
| `scripts/make-og-pages.mjs` | Builds the share cards | `npm run og` |
| `scripts/snapshot-policies.mjs` | Records policy versions | `npm run snapshot` |
| `scripts/sync-places-left-behind-docs.mjs` | Copies the game documents | `npm run docs:sync` |
| `scripts/status-publish.mjs` | Writes the status file | `npm run status` |

### The commands

```powershell
npm install          # once, and after package changes
npm run dev          # local preview at http://localhost:4321
npm run build        # full production build into dist/
npm run preview      # serve the built site
npm run brand        # regenerate logo matrix, favicons, manifest, ZIP
npm run banners      # regenerate the two page banners
npm run og           # regenerate share cards
npm run pdfs         # policy PDFs and command cheatsheet
npm run policies:zip # complete policy set ZIP
npm run snapshot     # record policy version snapshots
npm run releases     # refresh the GitHub Releases manifest
npm run docs:sync    # copy the game documents
npm run contact      # local Node contact service
npm run hash-password -- "password"            # Node scrypt hash
npm run hash-password -- --worker "password"   # Worker PBKDF2 hash
```

### What `npm run build` actually does

It runs these steps in order. If one fails, the build stops.

1. Fetch GitHub releases.
2. Check that no internal material is in `src/content/`.
3. Build the policy PDFs.
4. Build the command cheatsheet.
5. Build the brand ZIP.
6. Build the policy ZIP.
7. Build the Astro site into `dist/`.

---

## 2.19 Server and configuration

| File | What it is | Edit it? |
| --- | --- | --- |
| `astro.config.mjs` | Site address, static output, redirects | Only for a redirect or a domain change |
| `tsconfig.json` | TypeScript settings | No |
| `package.json` | Dependencies and commands | Only to add a command |
| `package-lock.json` | Exact dependency versions | No. Do not delete it. |
| `.gitignore` | Files Git must ignore | Rarely |
| `.env.example` | The template for local settings | Yes, when a setting is added |
| `.env` | Your real local settings | Yes, but never commit it |
| `server/worker.mjs` | The deployed contact service | Only with care |
| `server/index.mjs` | The local contact service | Only with care |
| `server/hash-password.mjs` | Makes a password hash | No |
| `.github/workflows/deploy.yml` | The GitHub Pages deployment | Rarely |

### Redirects

**File:** `astro.config.mjs`

To move a page without breaking old links, add a line to the `redirects` block:

```js
'/old-address': '/new-address',
```

Then rename the page file. The old address now forwards to the new one.

---

# Part 3 — Advanced setup

You do not need this part to change text, add a page or publish. Read it only when you
touch the contact form, the secrets, the inbox, the assistant or the brand files.

## 3.1 The contact form and the contact service

The website is static. It cannot store a message by itself. A separate small service
does that.

| Part | What it is | Where it runs |
| --- | --- | --- |
| The form | A page on `/contact` | In the visitor's browser |
| The service | A small program that stores messages | A Cloudflare Worker, outside this build |
| The inbox | A private page that lists messages | The same Worker, at `/dashboard` |

The form posts to the address in `PUBLIC_CONTACT_ENDPOINT`. The build reads that value
once. If it is empty, the form shows its “not connected” state and offers the email
address instead.

### The deployed service

```text
https://next-step-studios-contact-wqep7k.freebuff.site
```

| Address | What it is |
| --- | --- |
| `/` | A short status page |
| `/healthz` | A machine check: storage, session, email |
| `/dashboard` | The private inbox |
| `/api/contact` | Where the form posts |

Publishing the website does **not** redeploy the Worker. They are separate.

### The local service

Use it only to test the form on your own computer. See
[3.2](#32-env-and-secrets) for the settings, then:

```powershell
npm run contact
```

It stores messages in `server-data/messages.ndjson`. That folder is ignored by Git and
is the only copy of the local inbox.

---

## 3.2 .env and secrets

### The two files

| File | What it is | Committed? |
| --- | --- | --- |
| `.env.example` | A template with names and safe example values | Yes |
| `.env` | Your real local values | No. Git ignores it. |

`.env.example` is public. Never put a real key in it.

### Create `.env`

1. Open the terminal in VS Code.
2. Run one of these:

   **PowerShell:**

   ```powershell
   Copy-Item .env.example .env
   ```

   **Git Bash:**

   ```bash
   cp .env.example .env
   ```

3. Open `.env` and fill in the values. Do not add spaces around `=`.
4. Save.
5. Check that Git ignores it:

   ```powershell
   git status --short
   ```

   `.env` must not appear.

### The values

| Variable | What it is | Can it stay empty? |
| --- | --- | --- |
| `PUBLIC_CONTACT_ENDPOINT` | Where the form posts | No. Empty means “not connected”. |
| `PORT` | Local service port, default `8787` | The default is fine |
| `DATA_DIR` | Local message folder, default `server-data` | The default is fine |
| `CONTACT_ALLOWED_ORIGIN` | The one origin allowed to post | No, for local form tests |
| `SESSION_SECRET` | A random 32+ character string | Empty disables the local dashboard |
| `ADMIN_PASSWORD_HASH` | A password hash | Empty disables local login |
| `CONTACT_WEBHOOK_URL` | Optional Discord or Slack webhook | Yes |
| `CONTACT_RATE_LIMIT` | Messages per address per 15 minutes | Yes |
| `RESEND_API_KEY` | Optional email key | Yes |
| `NOTIFY_EMAIL` | Where email copies go | Yes |
| `MAIL_FROM` | The sender address | Yes |

Do not rename a variable. The code reads these exact names.

### Make a session secret

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the output after `SESSION_SECRET=`. Do not reuse a password.

### Who reads what

| Place | Reads `.env`? | Where its values live |
| --- | --- | --- |
| GitHub Pages build | No | `SITE_URL` and `BASE_PATH` from the workflow |
| The website build | Only `PUBLIC_CONTACT_ENDPOINT` | `.env` or the shell |
| The deployed Worker | No | Sites → Next Step Studios Contact → Secrets |
| The local Node service | Yes | `.env` |

Putting `RESEND_API_KEY` in `.env` does not make the live form send email. Set it on the
Worker and redeploy.

### If you commit a secret by accident

1. Treat it as public. Revoke or rotate it first:
   - Resend: delete the key, make a new one.
   - Discord webhook: delete it, make a new one.
   - `SESSION_SECRET`: make a new one. All sessions end.
   - Admin password: reset it. See [3.3](#33-the-admin-inbox).
2. Remove it from Git:

   ```powershell
   git rm --cached .env
   git commit -m "Remove accidentally committed environment file"
   ```

3. Removing it from the latest commit does not remove it from history. Rotating the
   secret is the step that actually protects the service.

---

## 3.3 The admin inbox

The admin panel is **not** a page editor and **not** a content system. It is the
private inbox for messages sent through the contact form.

### Where it is

```text
https://next-step-studios-contact-wqep7k.freebuff.site/dashboard
```

It is not linked from the public site and it asks search engines to ignore it.

### First-time setup

1. Open the dashboard address in a normal browser window.
2. If no password is set, the page shows **First run** with two password fields.
3. Choose a password of **12 to 200 characters**. Use a password manager.
4. Enter it twice and submit.
5. Only a hash is stored. The password itself is not stored and cannot be read back.
6. The setup screen refuses to run again once a password exists.

If the page says **“This inbox already has a password”**, setup is done. Use the sign-in
form.

### Sign in and out

1. Open the dashboard address.
2. Enter the password.
3. A successful sign-in sets a cookie that lasts **8 hours**.
4. Click **Sign out** when you finish. On a shared computer, do not rely on the expiry.

### What the inbox can do

- Read every stored message.
- Mark a message **new**, **read** or **done**.
- Delete one message, after a confirmation. This cannot be undone.
- Download every message as a JSON file.
- Sign out.

It cannot edit pages, upload images, change policies, create users or reset its own
password through a screen.

### Reset the deployed password

**Option A — set a new hash as a Worker secret.**

1. Run:

   ```powershell
   npm run hash-password -- --worker "your new password"
   ```

2. Copy the whole line, which starts with `pbkdf2:`.
3. Open Sites → **Next Step Studios Contact → Secrets**.
4. Set `ADMIN_PASSWORD_HASH` to that line.
5. Redeploy the Worker.
6. Sign in with the new password.

**Option B — clear the stored hash in D1.**

Do this only if Option A is unavailable and no `ADMIN_PASSWORD_HASH` secret is set.

```sql
DELETE FROM settings WHERE key = 'admin_password_hash';
```

This deletes only the password. It does not delete messages. Do not run `DROP TABLE`.

### If you cannot sign in

1. **Wrong address?** It must be the `...freebuff.site/dashboard` address.
2. **Wrong password?** The service cannot recover it. Use a reset above.
3. **Too many attempts?** Login allows 10 attempts per 15 minutes. Wait.
4. **“Not configured”?** Open `/healthz` and check `storage`, `session` and `dashboard`.
5. **Cookie does not stick?** The cookie is `Secure`, so the page must be opened over
   HTTPS. Check that cookies are allowed.
6. **Still locked out?** Use a reset above.

---

## 3.4 The Step assistant

**Name:** Step. **Where:** the floating button at the bottom right of every page.

Step is **not** a language model. It is a local matcher. It reads two files from the
same site, scores the question against a list of facts, and shows the best answer. No
question is sent anywhere.

### How an answer is made

1. Opening the panel fetches `/assistant-facts.json` and `/search-index.json`.
2. `src/lib/assistant.ts` cleans the question, handles common typos, and scores it
   against the facts.
3. The answer is shown as plain text, with links and a **Copy** button.
4. Up to three **Continue with** chips may follow. They are curated questions.
5. If nothing matches, Step says it does not know and offers Search and Contact.

### The files

| File | Purpose |
| --- | --- |
| `src/components/Assistant.astro` | The button, panel, messages and keyboard behaviour |
| `src/lib/assistant.ts` | Matching, scoring, answers and fallbacks |
| `src/pages/assistant-facts.json.ts` | The facts |
| `src/pages/search-index.json.ts` | The shared search index |
| `src/pages/step.astro` | The public guide |

### Add or change an answer

Open `src/pages/assistant-facts.json.ts` and find the `facts` list.

```ts
fact(
  'studio',
  'Next Step Studios',
  ['what is next step studios', 'what is the studio'],
  'The answer shown to the visitor.',
  [link('/about', 'About the studio')],
  8,
),
```

| Part | Rule |
| --- | --- |
| `id` | Unique, lowercase, stable |
| `title` | Short label, also used for matching |
| `aliases` | Real questions a visitor might type. Add several. |
| `answer` | Plain text only. HTML is not rendered. |
| `links` | Public pages or public HTTPS addresses only |
| `priority` | 0–10. Higher wins a tie. |

Keep every answer traceable to a public page. If the page changes, change the fact.

### Test Step

1. Run `npm run dev` and open the site.
2. Open **Ask Step** and ask the suggested questions.
3. Ask something the site does not cover. It should say it does not know.
4. Open DevTools → Network. The only new requests should be the two JSON files.
5. Reload. The conversation should be gone.

### What not to do

- Do not add an AI service or an API key.
- Do not log, store or put the question in a URL.
- Do not render the answer as HTML.
- Do not put private channel addresses or credentials in the facts.

---

## 3.5 Regenerate the brand, banners and share cards

The logo files are generated from one master image. Do not hand-edit the generated
copies.

### The commands

```powershell
npm run brand     # logo matrix, favicons, manifest, brand ZIP
npm run banners   # the two page banners
npm run og        # the share cards
```

### The master image

The script reads the logo from the bot project:

```text
D:\NextStepStudios\DiscordBots\PrivateBots\NextStepStudioBot\images\server_logo\Next_StepStudios_Logo.png
```

If the file is elsewhere, set `BRAND_SOURCE` first:

```powershell
$env:BRAND_SOURCE = 'D:\path\to\Next_StepStudios_Logo.png'
npm run brand
```

### Where the logo appears

| Place | File |
| --- | --- |
| Header | `src/assets/brand/logo-mark.png` at 32 × 32 |
| Footer | The same mark at 34 × 34 |
| Browser tab | `public/brand/favicon-16.png`, `-32`, `-64`, `public/favicon.svg` |
| Apple icon | `public/brand/apple-touch-icon.png` |
| Press page | `public/brand/press/` |
| Banners | `src/assets/banners/` |
| Share cards | `public/og/` |

### If the logo is ever replaced

1. Put the new master image in the bot folder, or set `BRAND_SOURCE`.
2. In `scripts/make-brand-assets.mjs`, find the retired-mark block. Copy the old master
   into `public/brand/archive/` under a dated name, and update that block instead of
   deleting the old files.
3. Run `npm run brand`, `npm run banners`, `npm run og`.
4. Update the wording on `/press` if it describes the old mark.
5. Run `npm run build`.
6. Check every page that shows the logo, the browser tab and the brand ZIP.

---

## 3.6 GitHub Releases

**Script:** `scripts/fetch-releases.mjs`
**Output:** `src/data/releases.json` (generated; do not edit)

1. Set `RELEASE_REPOS` in `.env` to a comma-separated list:

   ```dotenv
   RELEASE_REPOS=Owner/repo,Owner/repo2
   ```

2. Optionally set `GITHUB_TOKEN` to avoid the anonymous rate limit.
3. Run:

   ```powershell
   npm run releases
   ```

The ten most recent releases are recorded. Builds belong on GitHub Releases, not in
this repository. `npm run build` refreshes the list automatically.

---

## 3.7 The live status feed

The status page reads a small JSON file that the bot writes every five minutes.

**The file:** `public/status.json`
**The reader:** `src/lib/status.ts` and `src/pages/status.astro`

```json
{
  "schema": 1,
  "generatedAt": "2026-12-09T12:00:00.000Z",
  "bot": { "online": true, "latencyMs": 42, "version": "1.0.0" },
  "checks": [{ "t": "2026-12-09T12:00:00.000Z", "online": true, "ms": 42 }]
}
```

| Rule | Value |
| --- | --- |
| Expected write | Every 5 minutes |
| Shown as stale after | 10 minutes |
| History window | 24 hours |

A status-only commit does not trigger a rebuild. The deploy workflow ignores
`public/status.json` on purpose.

If the feed cannot be read, the page says so and shows the copy published with the
build. It never invents a green dot.

---

## 3.8 Future accounts and the game launcher

These are plans, not features. Nothing here is built. The site must not advertise it.

### What is deliberately absent

- No registration, login, profile or user database.
- No account system in the contact service.
- No tokens in browser storage.
- No OAuth client.
- No game launcher or download authentication.

### Decisions worth keeping

1. **Keep the static site and the API separate.** A future account service is a third
   service, not a server added to this build.
2. **Keep the `/api` boundary.** A future account API uses its own versioned path.
3. **Use opaque user IDs.** Never use an email address or a Discord handle as a key.
4. **Hash passwords with a current algorithm.** Argon2id or the platform default.
5. **Use HttpOnly, Secure, SameSite cookies.** Never `localStorage` for a session.
6. **Keep the admin identity separate** from user identities.
7. **Plan data ownership and deletion** before storing user data. The privacy notice
   must describe it first.
8. **Do not trust the launcher.** Entitlement checks belong on a server.
9. **Choose the account provider later.** The boundary above keeps it reversible.
10. **Keep the domain stable.** Cookies and callbacks depend on it.

Do not add placeholder login buttons, “coming soon” account pages or fake user counts.

---

# Part 4 — Fixing problems

Start with the first red line in the terminal. It usually names the file and the line
number. Fix that one thing, save, and run the build again.

## 4.1 The build fails

1. Read the **first** error, not the last.
2. Note the file and line it names.
3. Open that file and compare it with the example in this guide.
4. The usual causes:
   - a missing comma or quote;
   - a status or category that is not allowed;
   - a missing image path;
   - an apostrophe inside a JavaScript string;
   - a file saved in the wrong folder.
5. Fix it and run `npm run build` again.

Do not delete a file to make an error go away. Do not edit `scripts/verify-content.mjs`
to make the guard pass.

## 4.2 A page is a 404

- Check the file is directly inside `src/pages/` and ends in `.astro`.
- Check the file name matches the address. `support-hours.astro` gives
  `/support-hours`.
- A dynamic page needs a matching content file. `/projects/next-step-bot` needs
  `src/content/projects/next-step-bot.md`.
- `/social` redirects to `/links` on purpose.
- If it works locally but not on GitHub Pages, open the Actions log. A page that failed
  to build does not exist.

## 4.3 An image is broken

- A path starting with `/` is relative to `public/`.
- Check the exact name and extension. GitHub Pages is case-sensitive.
- An image in `src/assets/` must be imported, not written as `/src/...`.
- Rebuild after adding a file.

## 4.4 The layout jumps when an image loads

The `width` and `height` attributes do not match the real image. Set them to the real
pixel size. Do not remove them.

## 4.5 The favicon did not change

Browsers cache favicons for a long time. Open a new incognito window, or hard-refresh
with `Ctrl+F5`. Check the file directly at `/brand/favicon-32.png`. If that file is
right, the browser cache is the problem.

## 4.6 The contact form fails

| Symptom | Cause | Fix |
| --- | --- | --- |
| “Not connected” | `PUBLIC_CONTACT_ENDPOINT` was empty at build time | Set it, restart `npm run dev`, rebuild |
| Error on send | The service is down or misconfigured | Open `/healthz` |
| `storage: missing` | The D1 binding is missing | Fix the Worker configuration |
| `session: missing` | `SESSION_SECRET` is missing | Set it on the Worker |
| `email: not configured` | No Resend key | Not an error. Messages are still stored. |
| CORS or origin error | The site's origin is not allowed | Check `ALLOWED_ORIGINS` on the Worker |
| 429 | Rate limit reached | Wait for the retry time |

## 4.7 The dashboard will not load

1. Open `/healthz` and `/api/state` directly.
2. `configured: false` means no password hash is set. Use the first-run screen.
3. `dashboard: incomplete` means D1 or `SESSION_SECRET` is missing.
4. See [3.3](#33-the-admin-inbox) for the full checklist.

## 4.8 A change appears on one page but not another

The value is probably written twice. Search the whole project with `Ctrl+Shift+F` for
the old text. Prefer changing the shared file in `src/lib/` so every page follows.

## 4.9 Git and GitHub problems

| Problem | What to do |
| --- | --- |
| `npm` is not recognised | Install Node.js LTS, close VS Code, reopen it |
| `npm install` fails | Check the connection. Delete `node_modules` and run it again. Do not delete `package-lock.json`. |
| Port 4321 is in use | Stop the other server, or run `npm run dev -- --port 4322` |
| Git asks for a password | Use a personal access token, not the account password |
| Push is rejected | Pull first, then push. Do not force-push. |
| The Actions run is red | Open the failing step. It is usually the same error as a local build. |
| The live page is old | Wait for the Actions run, then hard-refresh |
| A file you did not touch changed | The build regenerated it. Look at the diff before committing. |

## 4.10 Error table

| Message | What it means | What to do |
| --- | --- | --- |
| `InvalidContentEntryDataError` | A frontmatter value is not allowed | Compare with [5.1](#51-status-values) and [5.2](#52-categories-and-scopes) |
| `Could not find requested image` | An image path is wrong | Check `public/images/` and the exact name |
| `Unexpected token` | A missing comma, quote or brace | Look at the named line |
| `ENOENT: no such file` | A path points at a file that does not exist | Check the path, including capital letters |
| `verify-content` failed | Internal material is in `src/content/` | Remove it. Do not edit the guard. |
| `EADDRINUSE` | The port is taken | Use another port |
| `fatal: not a git repository` | The terminal is in the wrong folder | `cd D:\NextStepStudios\next-step-studios-website` |

---

# Part 5 — Reference

## 5.1 Status values

These are the only statuses a project may use. The build rejects anything else.

| Stored value | Shown as | Badge class | Means |
| --- | --- | --- | --- |
| `In development` | In Development | `status--dev` | Code exists and runs |
| `Prototype` | Prototype | `status--prototype` | An early working version |
| `Testing` | Testing | `status--testing` | A build is being tested |
| `Planned` | Planned | `status--planned` | Does not exist yet |
| `On hold` | On hold | `status--hold` | Paused |

There is no “Released” status. If a project ships, that is a deliberate change to the
schema and the badge styles.

### Other status words on the site

| Where | Values |
| --- | --- |
| Policy `docStatus` | `Current`, `Draft for review` (any value containing “draft” is a draft) |
| Bot module status | `tested`, `testing`, `wip`, `planned`, `not-implemented` |
| Game document status | `Current…`, `Draft…`, `Future Draft…`, or a reference value |
| Roadmap | Uses the project status values |

## 5.2 Categories and scopes

### Project categories

Exactly four. The build rejects a fifth.

| Category | Used for |
| --- | --- |
| `Discord bot` | The bot |
| `Games` | Games |
| `Apps & tools` | Small software |
| `Website` | This site |

A new project that does not fit should use the closest existing category, not a new
one. Adding a category means changing `src/content.config.ts` and the filter lists.

### Policy scopes

| Scope | Folder | Address |
| --- | --- | --- |
| `bot` | `src/content/policies/bot/` | `/policies/bot/<slug>` |
| `website` | `src/content/policies/website/` | `/policies/website/<slug>` |
| `game` | Empty. The game has its own section. | `/docs/places-left-behind` |

Do not put a website document in the bot folder to avoid a new folder.

### Download categories

`documents`, `brand`, `games`, `apps`, `tools`, `media`.

### Download platforms and kinds

| Field | Values |
| --- | --- |
| `platforms` | `windows`, `linux`, `macos`, `android`, `any` |
| `kinds` | `installer`, `archive`, `document`, `source`, `media` |

## 5.3 File naming rules

| Thing | Rule | Example |
| --- | --- | --- |
| Page file | Lowercase, hyphens, `.astro` | `support-hours.astro` |
| Content file | Lowercase, hyphens, `.md` | `next-step-bot.md` |
| Image | Lowercase, hyphens, no spaces | `project-everworks.webp` |
| Policy file | Lowercase, hyphens, `.md` | `data-retention.md` |
| Dynamic folder | Square brackets, exact | `[slug]` |

Never use spaces, capital letters or underscores in a new file name. The name often
becomes the address, and GitHub Pages is case-sensitive.

## 5.4 Commit messages

Write one short line that says what changed, then one or two sentences that say why.

Good:

```text
Add a NOVA OS section to the site

Add /nova with the verified boot steps and the planned phases, and link it
from the Studio menu.
```

Bad:

```text
update
```

One commit should be one change. If you changed two unrelated things, make two
commits.

## 5.5 Before you publish

- [ ] Every file is saved.
- [ ] `npm run build` ends with `Complete!`.
- [ ] The changed page looks right in the preview.
- [ ] The page looks right at a narrow width (about 390 px).
- [ ] Both themes look right.
- [ ] No new file appears in `git status` that should be ignored.
- [ ] The commit message says what changed.
- [ ] The Actions run is green after the push.
- [ ] The live page shows the change.

## 5.6 Every full path in one list

The most-used files, with the full path on this computer.

| What | Full path |
| --- | --- |
| This guide | `D:\NextStepStudios\next-step-studios-website\EDITING.md` |
| Game page guide | `D:\NextStepStudios\next-step-studios-website\PLACES_LEFT_BEHIND_EDITING.md` |
| Home page | `D:\NextStepStudios\next-step-studios-website\src\pages\index.astro` |
| NOVA OS page | `D:\NextStepStudios\next-step-studios-website\src\pages\nova.astro` |
| Projects list | `D:\NextStepStudios\next-step-studios-website\src\pages\projects\index.astro` |
| One project | `D:\NextStepStudios\next-step-studios-website\src\pages\projects\[slug].astro` |
| Devlog list | `D:\NextStepStudios\next-step-studios-website\src\pages\devlog\index.astro` |
| One devlog entry | `D:\NextStepStudios\next-step-studios-website\src\pages\devlog\[slug].astro` |
| Policy hub | `D:\NextStepStudios\next-step-studios-website\src\pages\policies\index.astro` |
| One policy | `D:\NextStepStudios\next-step-studios-website\src\pages\policies\[scope]\[slug].astro` |
| Downloads | `D:\NextStepStudios\next-step-studios-website\src\pages\downloads\index.astro` |
| Commands | `D:\NextStepStudios\next-step-studios-website\src\pages\commands.astro` |
| Modules | `D:\NextStepStudios\next-step-studios-website\src\pages\modules\index.astro` |
| About | `D:\NextStepStudios\next-step-studios-website\src\pages\about.astro` |
| Team | `D:\NextStepStudios\next-step-studios-website\src\pages\team.astro` |
| Now | `D:\NextStepStudios\next-step-studios-website\src\pages\now.astro` |
| Press and brand | `D:\NextStepStudios\next-step-studios-website\src\pages\press.astro` |
| Roadmap page | `D:\NextStepStudios\next-step-studios-website\src\pages\roadmap.astro` |
| Changelog page | `D:\NextStepStudios\next-step-studios-website\src\pages\changelog.astro` |
| Status page | `D:\NextStepStudios\next-step-studios-website\src\pages\status.astro` |
| Stack page | `D:\NextStepStudios\next-step-studios-website\src\pages\stack.astro` |
| FAQ page | `D:\NextStepStudios\next-step-studios-website\src\pages\faq.astro` |
| Glossary page | `D:\NextStepStudios\next-step-studios-website\src\pages\glossary.astro` |
| Trust centre | `D:\NextStepStudios\next-step-studios-website\src\pages\trust.astro` |
| Links page | `D:\NextStepStudios\next-step-studios-website\src\pages\links.astro` |
| Contact page | `D:\NextStepStudios\next-step-studios-website\src\pages\contact.astro` |
| Search page | `D:\NextStepStudios\next-step-studios-website\src\pages\search.astro` |
| Step guide | `D:\NextStepStudios\next-step-studios-website\src\pages\step.astro` |
| Sitemap page | `D:\NextStepStudios\next-step-studios-website\src\pages\sitemap\index.astro` |
| 404 page | `D:\NextStepStudios\next-step-studios-website\src\pages\404.astro` |
| Page shell | `D:\NextStepStudios\next-step-studios-website\src\layouts\Base.astro` |
| Header | `D:\NextStepStudios\next-step-studios-website\src\components\Header.astro` |
| Footer | `D:\NextStepStudios\next-step-studios-website\src\components\Footer.astro` |
| Status badge | `D:\NextStepStudios\next-step-studios-website\src\components\StatusBadge.astro` |
| Project card | `D:\NextStepStudios\next-step-studios-website\src\components\ProjectCard.astro` |
| Gallery | `D:\NextStepStudios\next-step-studios-website\src\components\ProjectGallery.astro` |
| Assistant | `D:\NextStepStudios\next-step-studios-website\src\components\Assistant.astro` |
| Studio facts | `D:\NextStepStudios\next-step-studios-website\src\lib\site.ts` |
| Official links | `D:\NextStepStudios\next-step-studios-website\src\lib\links.ts` |
| Discord settings | `D:\NextStepStudios\next-step-studios-website\src\lib\discord.ts` |
| Commands list | `D:\NextStepStudios\next-step-studios-website\src\lib\commands.ts` |
| Modules list | `D:\NextStepStudios\next-step-studios-website\src\lib\modules.ts` |
| Team list | `D:\NextStepStudios\next-step-studios-website\src\lib\contributors.ts` |
| Roadmap list | `D:\NextStepStudios\next-step-studios-website\src\lib\roadmap.ts` |
| Changelog list | `D:\NextStepStudios\next-step-studios-website\src\lib\changelog.ts` |
| FAQ list | `D:\NextStepStudios\next-step-studios-website\src\lib\faq.ts` |
| Glossary list | `D:\NextStepStudios\next-step-studios-website\src\lib\glossary.ts` |
| Content rules | `D:\NextStepStudios\next-step-studios-website\src\content.config.ts` |
| Projects content | `D:\NextStepStudios\next-step-studios-website\src\content\projects\` |
| Devlog content | `D:\NextStepStudios\next-step-studios-website\src\content\devlog\` |
| Bot policies | `D:\NextStepStudios\next-step-studios-website\src\content\policies\bot\` |
| Website policies | `D:\NextStepStudios\next-step-studios-website\src\content\policies\website\` |
| Game documents | `D:\NextStepStudios\next-step-studios-website\src\content\places-left-behind-docs\` |
| Manual downloads | `D:\NextStepStudios\next-step-studios-website\src\data\downloads.json` |
| Dark colours | `D:\NextStepStudios\next-step-studios-website\src\styles\global.css` |
| Light colours | `D:\NextStepStudios\next-step-studios-website\src\styles\theme.css` |
| Page styles | `D:\NextStepStudios\next-step-studios-website\src\styles\pages.css` |
| Hero image | `D:\NextStepStudios\next-step-studios-website\public\images\hero.webp` |
| Project covers | `D:\NextStepStudios\next-step-studios-website\public\images\` |
| Generated PDFs | `D:\NextStepStudios\next-step-studios-website\public\downloads\` |
| Generated brand files | `D:\NextStepStudios\next-step-studios-website\public\brand\` |
| Generated share cards | `D:\NextStepStudios\next-step-studios-website\public\og\` |
| Site settings | `D:\NextStepStudios\next-step-studios-website\astro.config.mjs` |
| Commands and packages | `D:\NextStepStudios\next-step-studios-website\package.json` |
| Local settings template | `D:\NextStepStudios\next-step-studios-website\.env.example` |
| Local settings | `D:\NextStepStudios\next-step-studios-website\.env` |
| Contact Worker | `D:\NextStepStudios\next-step-studios-website\server\worker.mjs` |
| Local contact service | `D:\NextStepStudios\next-step-studios-website\server\index.mjs` |
| Deploy workflow | `D:\NextStepStudios\next-step-studios-website\.github\workflows\deploy.yml` |
| Master logo (outside the repo) | `D:\NextStepStudios\DiscordBots\PrivateBots\NextStepStudioBot\images\server_logo\Next_StepStudios_Logo.png` |

---

*This guide describes the site as it is. When the site changes, change the guide in the
same commit.*

