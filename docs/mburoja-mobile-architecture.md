# Mburoja Mobile App Architecture Blueprint (React + Capacitor + Firebase)

This document defines the **system architecture first** for a React-based mobile app (Capacitor) modeled after the structural logic of Muslimani Ideal → Mburoja.

## 1) Architecture Decisions

### Frontend Stack
- **Build tool:** Vite
- **Framework:** React + TypeScript
- **Routing:** React Router
- **State management:** Zustand
- **Styling:** Tailwind CSS (mobile-first utility workflow)

### Mobile Wrapper
- **Capacitor** for iOS and Android from one React codebase.

### Backend Choice
- **Firebase** selected for speed and control:
  - Firestore for structured content + user metadata
  - Storage for audio files and media assets
  - Firebase Auth (optional but recommended) for user-specific data sync

## 2) High-Level System Design

```txt
[React App (Vite + TS)]
   ├─ UI Layer (components/pages)
   ├─ Navigation (React Router + tab layout)
   ├─ State (Zustand stores)
   ├─ Data Access (services/firebase/*)
   └─ Offline Cache (IndexedDB/localStorage strategy)
            │
            ▼
[Capacitor Runtime]
   ├─ Android container
   └─ iOS container
            │
            ▼
[Firebase]
   ├─ Firestore (categories, duas, user_data)
   ├─ Storage (audio files)
   └─ Auth (optional user identity)
```

## 3) Navigation & Screen Flow

### Tab Navigation (root)
1. **Home**
2. **Categories**
3. **Favorites**
4. **Settings**

### Flow Map
```txt
Home
 ├─ Highlighted Duas
 ├─ Morning & Evening
 └─ Recently Viewed

Categories
 └─ Category List
     └─ Dua List
         └─ Dua Detail

Dua Detail
 ├─ Arabic Text
 ├─ Translation
 ├─ Transliteration
 ├─ Audio Player
 └─ Save Button
```

## 4) Firebase Data Model

## Collections

### `categories`
- `id: string`
- `title: string`
- `slug: string`
- `order: number`
- `icon: string`

### `duas`
- `id: string`
- `category_id: string`
- `title: string`
- `arabic_text: string`
- `translation: string`
- `transliteration: string`
- `audio_url: string`
- `reference: string`
- `order: number`

### `user_data` (per user)
- `favorites: string[]` (dua ids)
- `last_read: string | null` (dua id)
- `settings: {`
  - `language: string`
  - `notifications_enabled: boolean`
  - `theme: 'light' | 'dark' | 'system'`
`}`

## Suggested Firestore Structure
```txt
categories/{categoryId}
duas/{duaId}
users/{userId}/meta/user_data
```

## 5) Project Structure (React)

```txt
src/
 ├─ components/
 │   ├─ common/
 │   ├─ cards/
 │   ├─ player/
 │   └─ navigation/
 ├─ pages/
 │   ├─ Splash/
 │   ├─ Onboarding/
 │   ├─ Home/
 │   ├─ Categories/
 │   ├─ DuaList/
 │   ├─ DuaDetail/
 │   ├─ Favorites/
 │   └─ Settings/
 ├─ hooks/
 ├─ store/
 ├─ services/
 │   ├─ firebase/
 │   ├─ cache/
 │   └─ audio/
 ├─ assets/
 └─ utils/
```

## 6) Figma-First Definition (Before AI Generation)

### Design System Requirements
- Typography scale
- Arabic font support (**critical**)
- RTL-ready layout patterns
- Spacing system
- Button variants
- Card components
- Reusable audio player component

### Required Mobile Pages (390px frame)
1. Splash
2. Onboarding
3. Home
4. Category List
5. Dua List
6. Dua Detail
7. Favorites
8. Settings

**Rule:** no visual experimentation before these foundations are finalized.

## 7) Capacitor Integration Flow

After React app foundation is ready:

```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npx cap add android
npx cap add ios
npm run build
npx cap sync
npx cap open android
```

Update cycle:

```bash
npm run build
npx cap copy
```

## 8) Offline and Performance Strategy

- Cache critical content (categories + frequently read duas) for offline usage.
- Lazy-load long dua lists and avoid loading full dataset at first render.
- Preload only active/nearby audio, not entire catalog.
- Verify Arabic font rendering and line-height on both iOS and Android.
- Prepare route patterns for optional deep linking.

## 9) MVP Feature Scope

### Included in MVP
- Browse categories and duas
- Dua detail with Arabic, translation, transliteration
- Audio playback
- Favorites
- Basic settings
- Recently viewed
- Offline baseline caching

### Post-MVP Expansion
- Daily reminder notifications
- Dark mode
- Multi-language toggle
- Search
- Bookmark folders
- Progress tracking
- Tasbeeh digital counter

## 10) Execution Sequence (Locked)

1. Finalize content structure.
2. Build Firebase schema.
3. Design full mobile Figma flow.
4. Generate UI from Figma to React.
5. Connect Firebase APIs.
6. Add offline storage.
7. Wrap with Capacitor.
8. Test on physical Android + iOS devices.
9. Optimize performance.
10. Publish.

Execution discipline determines quality.
