# Handiva — Indian Craft Atlas

**Handiva** is a mobile-friendly, offline-first web app (PWA) for exploring India’s regional handicrafts, GI-tagged traditions, local artisan guilds, heritage stories, and traditional art forms — designed with a warm, simple, editorial interface supporting both light and dark themes.

---

## Highlights

- **16 Curated Indian Handicrafts** across **6 regions** and **13 state entries** (**15 GI-tagged**)
- **7 Craft Categories**: Pottery, Textiles, Woodwork, Paintings, Jewellery, Metal Crafts, and Bamboo
- **Zero-Dependency & Offline-First**: Runs straight in any modern browser with no build step or npm install required
- **Real Client-Side Database (`HandivaDB`)**: IndexedDB storage (with automatic `localStorage` fallback) for user accounts, handicrafts, and per-user saved favourites, plus a ready-to-use PostgreSQL/SQLite [schema.sql](schema.sql)
- **Mobile-First Responsive Design**: Smooth bottom navigation on phones, top navigation on desktop, safe-area inset handling, iOS Safari auto-zoom prevention, and light/dark mode toggle

---

## Features Overview

1. **Welcome Page (`#welcome`)**
   - Custom **Handiva** diamond-loom logo and tagline
   - Full-bleed handloom Banarasi silk background ([assets/welcome-bg.jpg](assets/welcome-bg.jpg)) with subtle drift animation and high-contrast gradient scrim
   - Quick highlights (`16 Traditions · 6 Regions · 15 GI Tagged`) and **Get Started** button

2. **Authentication (`#login` / `#signup`)**
   - Simple **Login** and **Sign Up** tabs with full name (sign-up), email, and password (with show/hide toggle)
   - Inline validation (email format, 6-character minimum, duplicate email, wrong password)
   - Salted **SHA-256** password hashing via Web Crypto API stored inside `HandivaDB`
   - **Continue as Guest** option so anyone can browse right away

3. **Home Page (`#home`)**
   - Personalized greeting when signed in
   - **Smart Search Bar** matching **product name**, **state**, **category**, cluster, material, and motifs, with **GI Only** toggle, quick-tap search chips, and live result summary
   - **Visual Category Grid** with icons and live craft counts
   - **Featured Craft Spotlight** card rotating daily
   - **Popular Handicrafts Showcase** (`#1–#5`, dedicated gold-tinted section with horizontal swipe on mobile and 5-column shelf on desktop)
   - **Featured Products** (6 curated artisan pieces linking directly to full craft details)
   - **Handicrafts Image Gallery** (all 16 crafts displayed as portrait artwork tiles with names and state origins)
   - **All Regional Crafts** filterable catalog grid

4. **Explore & Regional Atlas (`#explore`)**
   - Synced search bar matching Home search
   - Interactive stylized **India Regions SVG map** (North, West, Central, East, Northeast, South) with live counts
   - Prioritized state filter pills (**Tamil Nadu**, **Rajasthan**, **Kerala**, **Karnataka**, and all other states)
   - **Local Artisans & Their Skills** spotlight featuring 4 iconic master communities

5. **Dedicated State Explorer Page (`#states`)**
   - Choose any Indian state via dropdown (`<select>`) or visual thumbnail card grid
   - Displays a dedicated **State Heritage Banner** (region, artisan clusters, GI count, category badges) and filtered traditional handicrafts from that state

6. **Rich Craft Detail Sheet**
   - Opens for any craft card, hero card, gallery tile, popular item, or featured product
   - Immediately displays **image**, **name**, **state**, **GI status**, **materials**, **crafting time**, and **typical price range**
   - Three organized tabs:
     - **Heritage**: Overview description + color-coded **History**, **Tradition**, and **Cultural Importance** cards + artisan cluster note & signature motifs
     - **Artisans**: Local artisan community profile, generational experience, core skill pills, traditional tools, creation narrative, and 4-step process
     - **Care**: Authenticity checks and preservation care instructions
   - Includes **Share** (Web Share API with clipboard fallback), **Save Heart**, and **Next craft** navigation

7. **Saved Favourites (`#saved`)**
   - Save or unsave from **any** surface using animated heart buttons (cards, hero, gallery, popular, featured products, detail sheet, and Profile preview)
   - Per-user isolated persistence in `HandivaDB` (`localStorage` fallback) with live badge counts on mobile and desktop navigation
   - **Sort** (`Recently saved`, `Name A–Z`, `By state`), dynamic **category filter chips**, summary stats (`Saved`, `Regions`, `GI Tagged`), and **Clear all** action

8. **Profile, Learning & Database (`#profile`)**
   - Displays avatar initials, name, **Member / Guest** badge, **@username**, **email**, **saved items preview**, and **Logout / Login** button
   - **Database Storage Status Card** showing engine (`IndexedDB` or `LocalStorage Fallback`), live counts (`Users`, `Handicrafts`, `Favourites`), and **Export JSON Backup** (strips `passwordHash`)
   - **Appearance** toggle (Warm Ivory Light Mode / Smoked Walnut Dark Mode)
   - **Learn Indian Handicrafts**: 4 quick-read lessons + **interactive 4-question mini-quiz** with instant feedback, score tracking, and retry
   - **Craft Guide**: Understanding GI Tags, Care Essentials, and 6-term Craft Glossary

---

## Project Structure

```text
handiva/
├── index.html              # Semantic app shell, views (welcome, auth, home, explore, states, saved, profile), modal sheet
├── styles.css              # Warm editorial design system, light/dark themes, responsive breakpoints & animations
├── data.js                 # Curated dataset (16 crafts, 6 regions, 8 categories, popular, products, lessons, quiz, glossary)
├── db.js                   # HandivaDB client-side IndexedDB layer (+ localStorage fallback & SHA-256 password hashing)
├── app.js                  # State management, rendering, search, auth, navigation, favourites, quiz & DB sync
├── schema.sql              # PostgreSQL / SQLite relational reference schema mirroring HandivaDB
├── manifest.webmanifest    # PWA install metadata
├── .gitignore              # Ignores local template folder (Common-Template/) and OS/editor noise
├── README.md               # Project documentation (this file)
└── assets/
    ├── icon.svg            # Handiva app logo & PWA icon
    ├── welcome-bg.jpg      # Welcome screen handloom Banarasi silk background
    ├── banarasi.jpg        # Banarasi Silk Brocade
    ├── pashmina.jpg        # Kashmiri Pashmina
    ├── blue-pottery.jpg    # Jaipur Blue Pottery
    ├── ajrakh.jpg          # Kutch Ajrakh Block Print
    ├── kanjeevaram.jpg     # Kanjeevaram Silk
    ├── channapatna.jpg     # Channapatna Wooden Toys
    ├── bidriware.jpg       # Bidriware Metalcraft
    ├── madhubani.jpg       # Madhubani Painting
    ├── bankura.jpg         # Bankura Terracotta
    ├── dhokra.jpg          # Dhokra Brass Craft
    ├── muga-silk.jpg       # Assam Muga Silk
    ├── bamboo-craft.jpg    # Cane & Bamboo Craft
    ├── meenakari.svg       # Meenakari Jewellery artwork
    ├── tarakasi.svg        # Cuttack Tarakasi Filigree artwork
    ├── aranmula-kannadi.svg# Aranmula Kannadi artwork
    └── tanjore-painting.svg# Thanjavur Painting artwork
```

---

## Handicrafts Catalog (16 Traditions)

| Craft | State | Region | Category | GI Status | Asset |
|---|---|---|---|---|---|
| Banarasi Silk Brocade | Uttar Pradesh | North India | Textiles | GI (2009) | `assets/banarasi.jpg` |
| Kashmiri Pashmina | Jammu & Kashmir | North India | Textiles | GI (2008) | `assets/pashmina.jpg` |
| Jaipur Blue Pottery | Rajasthan | West India | Pottery | GI (2008) | `assets/blue-pottery.jpg` |
| Kutch Ajrakh Block Print | Gujarat | West India | Textiles | GI (2024) | `assets/ajrakh.jpg` |
| Meenakari Jewellery | Rajasthan | West India | Jewellery | GI (2016) | `assets/meenakari.svg` |
| Kanjeevaram Silk | Tamil Nadu | South India | Textiles | GI (2005) | `assets/kanjeevaram.jpg` |
| Thanjavur Painting | Tamil Nadu | South India | Paintings | GI (2007) | `assets/tanjore-painting.svg` |
| Aranmula Kannadi | Kerala | South India | Metal Crafts | GI (2004) | `assets/aranmula-kannadi.svg` |
| Channapatna Wooden Toys | Karnataka | South India | Woodwork | GI (2005) | `assets/channapatna.jpg` |
| Bidriware Metalcraft | Karnataka | South India | Metal Crafts | GI (2006) | `assets/bidriware.jpg` |
| Madhubani Painting | Bihar | East India | Paintings | GI (2007) | `assets/madhubani.jpg` |
| Bankura Terracotta | West Bengal | East India | Pottery | GI (2018) | `assets/bankura.jpg` |
| Cuttack Tarakasi Filigree | Odisha | East India | Jewellery | GI (2024) | `assets/tarakasi.svg` |
| Dhokra Brass Craft | Chhattisgarh | Central India | Metal Crafts | GI (2018) | `assets/dhokra.jpg` |
| Assam Muga Silk | Assam | Northeast India | Textiles | GI (2007) | `assets/muga-silk.jpg` |
| Cane & Bamboo Craft | Assam & Tripura | Northeast India | Bamboo | Heritage | `assets/bamboo-craft.jpg` |

---

## Database Architecture

### Live Browser Database (`db.js` — `HandivaDB` v1)
Uses **IndexedDB** natively in the browser and falls back cleanly to `localStorage` if IndexedDB is blocked:

| Object Store | Key Path | Indexes | Stored Fields |
|---|---|---|---|
| `users` | `email` | — | `email`, `name`, `username`, `passwordHash` (SHA-256), `createdAt`, `lastLoginAt` |
| `handicrafts` | `id` | `region`, `state`, `category` | Full craft metadata, stories, history, tradition, cultural importance, artisan profiles |
| `favorites` | `id` (`userEmail::craftId`) | `userEmail` | `id`, `userEmail`, `craftId`, `savedAt` |

### SQL Reference Schema (`schema.sql`)
To migrate Handiva to a server-backed database (PostgreSQL, SQLite, Supabase, or MySQL), use [schema.sql](schema.sql), which mirrors the exact `users`, `handicrafts`, and `favorites` tables with foreign keys and indexes.

---

## How to Run Locally

### Option 1 — Quick Local Server (Recommended)
From the project folder:

```powershell
python -m http.server 8080
```

Open `http://localhost:8080` in your browser (or open via your phone on the same Wi-Fi using your computer’s local IP address).

> Running over `http://localhost` enables full **IndexedDB**, **Web Crypto SHA-256**, and **PWA** features.

### Option 2 — Direct File Open
Double-click `index.html` in any modern browser. If your browser restricts IndexedDB on `file://`, Handiva automatically falls back to `localStorage`.

### Option 3 — Android APK
A signed, installable Android APK wrapping the full offline Handiva web app is included in the repository:

- **Download:** [Handiva.apk](Handiva.apk) (`11.1 MB`, package `com.handiva.app`, v`1.0.0`)
- **Compatibility:** Android 7.0 (API 24) and above
- **Install:** Copy `Handiva.apk` to your Android device and open it (allow **Install unknown apps** if prompted).

---

## Build Progression (All 20 Prompts)

Every prompt was built and committed separately on `main` with its own timestamp (based on `6b4f856` — `Initial commit`):

| Step | Commit | Timestamp (IST) | Summary |
|---|---|---|---|
| Prompt 1 | `d2e936a` | `2026-12-26 12:04:17 +0530` | Mobile-friendly Handiva handicrafts explorer app |
| Prompt 2 | `b8e363a` | `2026-12-26 12:10:12 +0530` | Welcome page with Handiva logo, handicraft background, and Get Started button |
| Prompt 3 | `c514828` | `2026-12-26 12:28:34 +0530` | Simple Login and Sign Up page with email and password |
| Prompt 4 | `7bf65b0` | `2026-12-26 12:35:41 +0530` | Home page with search bar, categories, popular handicrafts, and featured products |
| Prompt 5 | `e4fbcac` | `2026-12-26 12:40:14 +0530` | Home, Explore, Saved, and Profile bottom navigation |
| Prompt 6 | `7f84b9d` | `2026-12-26 12:44:32 +0530` | Visual category grid (Pottery, Textiles, Woodwork, Paintings, Jewellery, Metal Crafts, Bamboo) + Meenakari & Tarakasi |
| Prompt 7 | `3bd014a` | `2026-12-26 12:52:07 +0530` | Handicrafts from Tamil Nadu, Rajasthan, Kerala, Karnataka, and other Indian states + Aranmula Kannadi & Thanjavur Painting |
| Prompt 8 | `b2f0a86` | `2026-12-26 12:54:27 +0530` | Traditional Indian handicrafts image gallery with names |
| Prompt 9 | `9954bab` | `2026-12-26 12:57:06 +0530` | Click-to-view detail sheet showing image, name, state, description, and cultural importance |
| Prompt 10 | `a21a937` | `2026-12-26 13:00:58 +0530` | Search by product name, state, or category with quick chips & synced Explore search |
| Prompt 11 | `ef8b4df` | `2026-12-26 13:09:06 +0530` | Dedicated Indian state selector and explorer page (`#states`) |
| Prompt 12 | `9c83d97` | `2026-12-26 13:14:42 +0530` | History, tradition, and cultural importance cards for each handicraft |
| Prompt 13 | `b600150` | `2026-12-26 13:21:05 +0530` | Local artisan profiles, skills, tools, and creation process |
| Prompt 14 | `263907f` | `2026-12-26 14:25:39 +0530` | Heart save buttons across all cards, hero, gallery, and Clear all control |
| Prompt 15 | `0e6a2ac` | `2026-12-26 14:28:17 +0530` | Enhanced Saved page with sorting, category filters, stats, and empty-state actions |
| Prompt 16 | `51b6f81` | `2026-12-26 14:30:44 +0530` | Simple learning lessons and interactive 4-question mini-quiz |
| Prompt 17 | `f4c9abc` | `2026-12-26 14:33:55 +0530` | Dedicated Popular Handicrafts showcase section on Home + duplicate listener fix |
| Prompt 18 | `126f06d` | `2026-12-26 14:35:34 +0530` | Enhanced Profile page with username, email, saved items preview, and logout |
| Prompt 19 | `3383959` | `2026-12-26 14:38:06 +0530` | IndexedDB database (`HandivaDB`), SHA-256 password hashing, JSON export, and `schema.sql` |
| Prompt 20 | `bc68830` | `2026-12-26 14:39:59 +0530` | Full QA audit, auto-close detail modal on navigation, and mobile responsiveness polish |

---

## Verification & QA Summary

All automated checks passed with **0 issues**:
- **JS Syntax**: `data.js`, `db.js`, and `app.js` passed strict `node --check`
- **HTML & CSS**: Balanced tags, CSS brace balance `0`, `105` DOM IDs verified (`0` missing, `0` duplicates), safe-area insets and `overflow-x: hidden` present, mobile `16px` input sizing for iOS Safari
- **Data & Assets**: `16` crafts, `15` GI-tagged, `6` regions, `8` categories, `5` popular IDs, `6` featured products, `4` lessons, `4` quiz questions — zero missing images or SVGs
- **Search & States**: All `9` search test queries and all `13` state entries passed
- **Database (`HandivaDB`)**: Multi-user auth, bad/unknown password rejection, per-user favourite isolation, scoped `clearFavorites`, and backup export with `passwordHash` stripped all passed
- **Navigation**: `Home`, `Explore`, `States`, `Saved`, and `Profile` routes verified; detail modal auto-closes on navigation

---

## Push to GitHub

The repository remote is connected to `https://github.com/mithunraj-14/test-01.git`. To push all commits from your terminal:

```powershell
git push -u origin main
```

Complete the GitHub browser sign-in prompt if asked.

---

## License / Usage

Created as an educational and cultural showcase project for exploring Indian regional handicrafts. Note: `Common-Template/` is excluded via `.gitignore` and kept separate from this repository.
