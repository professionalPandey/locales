# React Native i18n MVP (Expo + i18next)

This project is a **minimal MVP** demonstrating **best‑practice usage of `i18next` and `react-i18next` in a React Native app** built with **Expo (TypeScript)**.

The app contains **one screen** with:

- Localized text (English / Hindi)
- A language toggle button
- Proper i18n initialization and language persistence

The goal is to showcase **correct architecture and UX patterns**, not UI complexity.

---

## Tech Stack

- Expo (Blank + TypeScript)
- React Native
- i18next
- react-i18next
- expo-localization
- @react-native-async-storage/async-storage
- pnpm

---

## Project Structure

```
src/
 ├─ i18n/
 │   ├─ index.ts
 │   └─ locales/
 │       ├─ en.json
 │       └─ hi.json
 ├─ screens/
 │   └─ HomeScreen.tsx
 └─ App.tsx
```

---

## Prerequisites

- Node.js (LTS recommended)
- pnpm (`npm install -g pnpm`)
- Expo Go app (for running on a physical device)

---

## Install Dependencies

```bash
pnpm install
```

---

## i18n Initialization

- i18n is initialized **once** in `src/i18n/index.ts`
- Device language is detected using `expo-localization`
- Selected language is persisted using `AsyncStorage`

**Important:** `i18n` must be imported in `App.tsx` to initialize translations.

---

## Language Toggle UX

- The button label always shows the **target language**, not the current one

  - English active → button shows Hindi text
  - Hindi active → button shows English text

- `i18n.getFixedT()` is used to fetch translations from a specific language

This avoids ambiguity and demonstrates correct internationalization UX.

---

## Start the Project

```bash
pnpm start
```

Then:

- Press `i` to run on iOS simulator
- Press `a` to run on Android emulator
- Or scan the QR code using Expo Go

---

## Common Notes

- pnpm warnings about deprecated subdependencies are normal in Expo projects
- No UI library is used (intentionally minimal)
- The architecture scales easily to more languages and screens

---

## Purpose of This MVP

- Demonstrate **clean i18n setup**
- Show **runtime language switching**
- Follow **production‑ready patterns** in a small scope
- Suitable for reference, demos, and interviews

---

## License

MIT
