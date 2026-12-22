# Project

SOVEN is a Vanilla JS (ES modules) SPA store using Tailwind 4, Vite 8,
Firebase Auth and Firestore, and products from dummyjson.com.

- `src/config/` initializes Firebase.
- `src/controller/` handles user interactions and coordinates rendering.
- `src/model/` holds application state and model operations.
- `src/services/` provides auth, cart, and product access.
- `src/utils/` contains shared helpers.
- `src/views/` renders page markup.

Build with `npm run build`.

# Architecture

- Use MVC plus services and a router. Dependencies are injected into the controller from `src/main.js`.
- `src/controller/controller.js` must have no imports.
- Views only render. They do not write state or call services.
- Firestore is the source of truth for the cart. `state.cart` is a temporary copy.
- Escape API data in the model before passing it to views.

# Fixed decisions

- Checkout stays disabled. There is no payment gateway.
- The public guest account stays as it is.

# Working rules

- Do only what the task describes. No extra features, refactoring, reformatting, or renaming.
- Make the smallest change that completes the task.
- If a task is unclear or conflicts with these rules, ask before editing.
- After each task, run `npm run build`, list changed files and lines, then stop.
- Do not run `git commit` or `git push`.
- For reviews, do not edit files. Report missing requirements, bugs, and out-of-scope changes only.
