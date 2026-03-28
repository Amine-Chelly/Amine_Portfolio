---
description: how this project is going to unfold
---

# gemini.md

## 🌌 Antigravity Rules — React + Django Project

---

## 1. 🧠 Architecture Overview

* Frontend: **React**
* Backend: **Django (REST API)**
* Communication: **HTTP API (JSON)**
* Separation is STRICT:

  * React handles UI only
  * Django handles logic, data, and security

---

## 2. 📁 Project Structure

### Frontend (React)

```
/src
  /components     → reusable UI components
  /pages          → main views (routes)
  /services       → API calls
  /hooks          → custom React hooks
  /utils          → helpers
  /assets         → images, icons
```

### Backend (Django)

```
/apps
  /users          → authentication & users
  /core           → shared logic
  /features       → main business features
```

Rules:

* Never mix frontend and backend logic
* Each Django app = one responsibility
* React components must stay small and reusable

---

## 3. ⚛️ React Rules

* Use **functional components only**
* Use hooks (`useState`, `useEffect`, custom hooks)
* No business logic inside components → move to `/services` or `/hooks`
* Keep components under ~200 lines

Example:

```js
// ✅ Good
const useUser = () => {
  const getUser = async () => {...}
  return { getUser }
}
```

---

## 4. 🐍 Django Rules

* Use **Django REST Framework**
* Keep views thin → logic goes into services
* Use serializers for validation
* Never trust frontend data

Example:

```python
# ✅ Good
class UserService:
    def create_user(data):
        ...
```

---

## 5. 🔌 API Communication

* All API calls go through `/services` in React
* Use a single API client (Axios or fetch wrapper)
* Handle:

  * errors
  * loading states
  * timeouts

Rules:

* No direct API calls inside components
* Always validate backend responses

---

## 6. 🎨 Styling

* Use **Tailwind (preferred)** or CSS modules
* No inline styles unless dynamic
* Mobile-first design

Rules:

* Consistent spacing and colors
* Reuse UI patterns (buttons, cards, inputs)

---

## 7. ⚡ Performance

* Lazy load pages
* Memoize expensive computations
* Avoid unnecessary re-renders

Backend:

* Optimize queries (`select_related`, `prefetch_related`)
* Avoid N+1 queries

---

## 8. 🔐 Security

Frontend:

* Never store secrets
* Use secure tokens (HTTP-only cookies if possible)

Backend:

* Validate EVERYTHING
* Use authentication (JWT or session-based)
* Protect endpoints (permissions)

---

## 9. 🧪 Testing

* Backend: test APIs and business logic
* Frontend: test critical flows

Minimum:

* Auth
* Main features
* API responses

---

## 10. 🔄 Git Workflow

Branches:

* `feature/...`
* `fix/...`
* `refactor/...`

Commits:

* `feat: add login API`
* `fix: correct token handling`
* `refactor: simplify user service`

Rules:

* No direct push to `main`
* Always test before merge

---

## 11. 🚀 Deployment

Before deploying:

* Remove console logs
* Check environment variables
* Run migrations
* Build frontend

---

## 12. 🚫 Anti-Patterns (DO NOT DO)

* ❌ Logic inside React components
* ❌ Direct DB queries inside Django views
* ❌ Hardcoded API URLs everywhere
* ❌ Massive components or files
* ❌ Ignoring error handling

---

## 🌟 Golden Rule

If frontend starts doing backend work OR backend starts doing UI work →
**you are doing it wrong. Refactor immediately.**
