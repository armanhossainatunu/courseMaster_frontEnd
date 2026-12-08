# CourseMaster Frontend Bug Fixes

This document summarizes frontend corrections applied during the source-code review.

## Fixes applied

### BUG-0017 — Authentication token storage key mismatch
- Standardized token storage on the `user_token` key.
- `saveToken`, `getToken`, and `clearToken` now use the same key.
- The Axios request interceptor sends the token as a Bearer token.

### BUG-0018 — Enrollment list response handling
- The enrollment reducer now supports the backend's direct array response.
- It also safely supports a `{ data: [...] }` response shape for compatibility.
- Invalid response shapes fall back to an empty array instead of setting the list to `undefined`.

### BUG-0019 — Protected route fails open
- Removed the fallback that granted access merely because a token existed.
- Protected routes now require successful `/auth/me` verification.
- Failed verification redirects to the login page.

### BUG-0020 — Development authentication bypass
- Removed URL/localStorage-based development bypass behavior.
- Removed hard-coded demo JWTs and direct portal bypass buttons from the login page.
- Removed bypass-only dashboard links from the navbar.
- Demo credential fill buttons remain as form helpers only; they do not authenticate users.

### BUG-0021 — Admin dashboard blank state
- Added explicit loading, success, and error states.
- Added a retry action when the administrator profile request fails.
- Admin routes no longer render a blank screen while user data is unavailable.

### Additional frontend correction — Navbar active-link state
- Fixed the navigation link class callback. Previously, checking whether the pathname started with `/` made every navigation item appear active.
- The active style now follows React Router's `isActive` value.

### Additional frontend correction — Login error handling
- A 401 response from login or registration is treated as a normal authentication form error.
- The global Axios interceptor no longer clears the session and redirects for failed login/registration attempts.

## Files changed

- `src/utils/auth.js`
- `src/services/api.js`
- `src/routes/ProtectedRoute.jsx`
- `src/routes/AdminRoute.jsx`
- `src/store/slices/enrollmentSlice.js`
- `src/pages/admin/components/AdminDashboard.jsx`
- `src/pages/Login/Login.jsx`
- `src/components/shared/Navbar.jsx`

## Verification

- ESLint passed for all eight changed JavaScript/JSX files.
- Full-project ESLint currently reports pre-existing issues in other files (unused variables and a React effect rule violation).
- Vite production build could not be completed in this environment because the extracted `node_modules` is missing the optional platform package `@rollup/rollup-linux-x64-gnu`.
- Browser testing, live API testing, and MongoDB integration testing have not been performed here.

## Local verification commands

```bash
npm install
npm run lint
npm run build
npm run dev
```

Configure `VITE_API_BASE_URL` in a local `.env` file using `.env.example` as a template. Do not commit `.env` or production secrets.
