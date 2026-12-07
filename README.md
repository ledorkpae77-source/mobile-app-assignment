# React Native Assignment Solutions

This repository contains the solutions for the four required tasks.

---

## 1. List Performance – ScrollView vs FlatList (1,000 items)

**File:** `app/list-perf.tsx`

- Renders 1,000 items with both `ScrollView` and `FlatList`.
- Toggle between the two modes to compare scroll performance.
- Use React Native Performance Monitor (Dev Menu → Show Perf Monitor) or the device frame-rate overlay while scrolling.

---

## 2. Flexbox Layout Challenge

**File:** `app/flexbox-layout.tsx`

- Recreates the midsemester UI structure (header + scrollable body + fixed footer).
- Built using **only Flexbox** properties:
  - Root: `flex: 1` + `flexDirection: 'column'`
  - Body: `flex: 1` (takes remaining space)
  - Header & Footer: fixed (`flexGrow: 0` / `flexShrink: 0`)
- No absolute positioning is used for the overall layout structure.

---

## 3. Platform Styling (Shadow / Elevation)

**File:** `app/platform-card.tsx`

- Card component with platform-specific styling using `Platform.select`.
- **iOS:** `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`
- **Android:** `elevation`
- Verify by running on both iOS Simulator and Android Emulator.

---

## 4. Design Token System

**Token file:** `theme.ts`

Defines centralized design tokens for:
- Colors
- Spacing
- Border radius
- Typography

**Refactored components that consume the theme (no hardcoded values):**

| Component                  | File                              |
|---------------------------|-----------------------------------|
| Total Investment Card     | `components/ThemedTotalCard.tsx`  |
| Section Header            | `components/ThemedSectionHeader.tsx` |
| Stock Card                | `components/ThemedStockCard.tsx`  |

**Demo screen showing the themed components in use:**  
`app/themed-demo.tsx`

---

## How to run / view each solution

After starting the Expo app, navigate to:

- `/list-perf` → Task 1
- `/flexbox-layout` → Task 2
- `/platform-card` → Task 3
- `/themed-demo` → Task 4
```
