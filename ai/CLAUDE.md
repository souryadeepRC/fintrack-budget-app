# CLAUDE.md – FinTrack Budget (Mobile App)

## 📌 Project Overview

FinTrack Budget is a personal finance tracking mobile application built using:

* React Native
* Redux Toolkit
* Appwrite (backend)

The application must share the same backend with the web app (Next.js).
After completing tasks just write the response context in bullets and in minimal texts. No need to add any filler words and code snippet in resolution results of chat window
---

## 🎯 Objectives

* Maintain single backend (Appwrite)
* Ensure clean, scalable architecture
* Follow consistent patterns across features
* Optimize for free-tier usage only

---

## 🏗️ Architecture

* UI Layer → Screens & Components
* State Layer → Redux Toolkit
* Data Layer → Appwrite Services
* Logic Layer → Hooks & Services

---

## 📦 State Management

* Use Redux Toolkit only
* Use slices per feature
* Keep state normalized
* Avoid deeply nested objects

---

## 📡 Backend Integration

* Use Appwrite SDK
* Centralize API calls in services/
* No direct API calls in components

---

## 📱 UI Guidelines

* Functional components only
* Keep screens lightweight
* Move logic to hooks/services
* Reuse components

---

## 🧪 Testing

* Jest
* React Native Testing Library
* Detox for E2E

---

## ⚠️ Constraints

* Only free tools allowed
* No new libraries without justification
* No duplicate logic

---

## 🧠 AI Behavior

* Always follow existing patterns
* Prefer reuse over new implementations
* Do not over engineer
