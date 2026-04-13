# Copilot Instructions – FinTrack Budget (Mobile)

## 📌 Project Context

This project is a **React Native mobile application** called **FinTrack Budget**, designed for personal finance tracking.

It shares a **common backend (Appwrite)** with a web application (Next.js).
All data (users, expenses, budgets) must remain consistent across platforms.

---

## 🧠 AI Usage Guidelines

When generating or modifying code:

* Always refer to:

  * `/ai/CLAUDE.md` → full project understanding
  * `/ai/context/` → architecture and patterns
  * `/ai/skills/` → reusable implementation logic
  * `/ai/rules/` → constraints and standards

* Do NOT assume new patterns

* Always follow existing implementation styles

---

## 🏗️ Tech Stack (Strict)

* React Native (TypeScript)
* Redux Toolkit (state management)
* Appwrite (backend services)

---

## 📦 State Management Rules

* Use **Redux Toolkit only**
* Use `createSlice` for state
* Use `createAsyncThunk` for async logic
* Keep state:

  * Flat (avoid deep nesting)
  * Minimal
* Use selectors for derived data

---

## 📡 API & Backend Rules

* Use **Appwrite SDK** via `services/`
* Do NOT call APIs directly from components
* Keep all backend logic reusable and centralized

---

## 📱 React Native Guidelines

* Use **functional components only**
* Use hooks (`useEffect`, `useMemo`, `useCallback`)
* Keep screens lightweight
* Move logic to:

  * hooks/
  * services/
* Reuse components from `components/`

---

## 🧪 Testing Strategy (FREE ONLY)

Use:

* Jest
* React Native Testing Library
* Detox (for E2E)

### Rules:

* Test business logic (reducers, services)
* Test critical flows (auth, expense creation)
* Avoid testing UI styles

---

## 📊 Analytics (FREE)

* Use Appwrite logs or functions
* Optional: PostHog free tier

Track:

* User actions
* Feature usage
* Errors

---

## ⚡ Performance Guidelines

* Avoid unnecessary re-renders
* Use memoization when needed
* Optimize lists using FlatList
* Lazy load heavy components

---

## 📂 Code Organization

* Keep files **< 300 lines**
* Separate:

  * UI → components/screens
  * Logic → hooks/services
  * State → store
* Use clear and consistent naming

---

## 🔐 Security Rules

* Never expose API keys
* Use Appwrite authentication
* Validate inputs before API calls

---

## ⚠️ Constraints (STRICT)

* ❌ Use only free tools/services
* ❌ Do NOT introduce new libraries without need
* ❌ Do NOT duplicate logic
* ❌ Do NOT use other state managers (Zustand, Context for global state)

---

## 🧭 Feature Development Workflow

When implementing a feature:

1. Create Redux slice
2. Add Appwrite service
3. Create screen/component
4. Connect navigation
5. Add basic tests

---

## 🎯 Coding Philosophy

* Prefer simplicity over complexity
* Reuse before creating new code
* Follow existing patterns strictly
* Avoid overengineering

---

## 📌 Final Instruction

If uncertain:

* Look for similar implementation in the project
* Follow established patterns
* Keep code clean, modular, and maintainable

---
