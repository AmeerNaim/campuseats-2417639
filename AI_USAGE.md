# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):None
- What I asked for:
- What I kept, changed or rejected, and why:Built the initial static layout and components independently based on the lab manual.
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s):Gemini
- What I asked for:Custom for 2 tone colour interface
- What I kept, changed or rejected, and why:sya simpan function basic and just tukar warna interface supya nmpk lebih menarik
- One thing the AI got wrong and how I fixed it:dia bagi 1 tone colour,sya bagi prompt yg lebih detail

## Week 3
- Tool(s): Gemini
- What I asked for: Guidance on controlled checkout form validation, useEffect data fetching with AbortController, and Feature 9 (Recently Viewed items) for matric ending in 9.
- What I kept, changed or rejected, and why: Adopted the array-deduplication slice logic for recently viewed items and the derived cart total calculation using reduce.
- One thing the AI got wrong and how I fixed it: None.

## Week 4
- Tool(s): Gemini
- What I asked for: Extracting custom hooks (useLocalStorage, useVendors, useCart), configuring React Router v8 nested routes with Layout and Outlet, and implementing persistent Recently Viewed item links for matric ending in 9.
- What I kept, changed or rejected, and why: Adopted the CartProvider wrapper with localStorage persistence and programmatic navigation using useNavigate() to /orders.
- One thing the AI got wrong and how I fixed it: None.

## Week 5
- Tool(s): Gemini
- What I asked for: Step-by-step guidance on setting up Firebase Authentication (AuthContext, useAuth, AuthProvider), protected routes for Cart and Orders, and updating Feature 9 (Recently Viewed) to save per user UID.
- What I kept, changed or rejected, and why: Kept the AuthProvider pattern with onAuthStateChanged cleanup, friendly error message mapping in authErrors.js, and dynamic localStorage keys (`ce-recent-${user.uid}`) cleared on logout.
- One thing the AI got wrong and how I fixed it: Initially missed creating `src/authErrors.js` in the root `src` folder which caused a Vite import error; created the file in `src/` and added standard `background-clip` CSS property to clear VS Code linter warnings.

## Week 6
- Tool(s): Gemini
- What I asked for: Full implementation of Cloud Firestore CRUD operations, services layer (`vendors.js`, `orders.js`, `recent.js`), real-time `onSnapshot` hooks, and M2 preparation documentation.
- What I kept, changed or rejected, and why: Kept the clean separation of Firestore logic inside `src/services/`, batch order creation per vendor, live `OrderStatus` tracker, `OrderActions` update/delete controls, and cloud-synced `recent/{uid}` for Feature 9.
- One thing the AI got wrong and how I fixed it: Resolved filename mismatches (`orders.js` and `OrderActions.jsx`), fixed `seedDemoData` document ID mapping when seeding `vendors.json`, and moved state resets out of `useEffect` in `HomePage.jsx` to satisfy React 19 ESLint rules.

## Week 7
-Tool Used: Google Gemini

-Purpose: Debugging Firestore Security Rules (firestore.rules) for role-based access control (student, vendor, admin), fixing argument mismatches in placeOrders() (orders.js) and VendorPage.jsx, resolving status pill rendering in OrderStatus.jsx (Completed vs. Cancelled), and configuring Firebase Hosting deployment (firebase init hosting and firebase deploy).

-Verification: All generated rules and React updates were manually reviewed and tested across student, vendor (Warung Selera Timur), and admin accounts both locally and on the deployed Firebase Hosting URL ([https://campuseats-2417639.web.app](https://campuseats-2417639.web.app)).
## Week 8 — Performance, Testing & Firebase Hosting
* **Tools Used:** Google Gemini
* **What I Asked:** How to apply `React.memo`, `useCallback`, `useMemo`, and `React.lazy` with `Suspense` to `MenuItemCard`, `CartProvider`, `App`, and `Layout`; how to configure Vitest with `jsdom` and write unit/component tests for `validateCheckout`, `MenuItemCard`, `ProtectedRoute`, and my personal feature (`updateRecentList` for Recently Viewed); and how to configure `firebase.json` for SPA deep-link rewrites and Firestore rules deployment.
* **What I Kept or Changed:** I kept the `React.lazy` code-splitting for `DashboardPage`, `AdminPage`, and `SeedPage`, `useCallback`/`useMemo` memoization in `CartProvider`, and the pure function extraction in `src/validation.js` and `src/features.js`. I adjusted `MenuItemCard.jsx` to support both an optional `onAdd` prop for isolated unit testing and `useCart()` for live app usage, and updated `HomePage.jsx` to preserve my existing Firestore `subscribeToRecent` listener alongside `updateRecentList`.
* **One Thing the AI Got Wrong:** In the initial `MenuItemCard.test.jsx` test file, `MenuItemCard` was rendered directly without wrapping it in `<CartProvider>`, which threw `Error: useCart must be used within a CartProvider` because `useCart()` executes unconditionally at the top of the component. Wrapping the test render helper in `<CartProvider>` fixed all three component tests immediately.
