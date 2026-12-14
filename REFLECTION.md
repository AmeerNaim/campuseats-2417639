# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperative telling the computer exactly how to build the screen step-by-step. Declarative (like React) just describing what I want the screen to look like, and React does the hard work to make it happen.

2. Why must a component name start with a capital letter?

It tells React that this is a special, custom component I made. If it starts with a lowercase letter, React just thinks it is a normal HTML tag like <div> or <p>.

3. What does a fragment <>...</> do, and why not just use a <div>?

A fragment groups items together without adding an extra, useless box to your webpage. If I use a <div> instead, that extra box can accidentally mess up my page's design and styling.

4. Name one benefit of splitting the UI into small components.

It allows me to easily reuse the exact same piece of code anywhere in my app. It also makes my code much easier to read and fix when something breaks.

## Week 2
- **Props vs. State:** Props pass read-only data from parent components (like `VendorCard` receiving a `vendor` object), whereas state (`useState`) holds interactive values owned by a component (such as search filters or form inputs).
- **Controlled Inputs:** Binding input `value` and `onChange` to React state keeps the UI and state synchronized in a single source of truth.
- **Lifting State Up:** Shared state is moved to the closest common parent so sibling components stay in sync without duplicating data.

## Week 3
- **Client-Side Routing:** React Router (`BrowserRouter`, `Routes`, `Route`) switches views based on URL paths like `/vendor/:id` without full-page reloads, preserving app state and speed.
- **URL Parameters (`useParams`):** Dynamic route segments like `:id` let one `VendorPage` component render any selected vendor's menu.
- **Global Context (`CartProvider`):** Wrapping the app in Context shares cart state and `localStorage` persistence across `VendorPage`, `Layout` badge counts, and `CartPage` without prop drilling.

## Week 4
- **Asynchronous Data Fetching:** Using `useEffect` with `fetch` loads external JSON data on mount while managing `loading`, `error`, and `data` states cleanly.
- **Cleanup & Race Conditions:** Using an `AbortController` or cleanup flag prevents state updates on unmounted components when navigating quickly between routes.
- **Personal Feature (Recently Viewed):** Stored visited vendor summaries in `localStorage` so students can quickly return to shops they recently browsed.

## Week 5
- **Firebase Authentication:** Replaced mock login state with `onAuthStateChanged`, `createUserWithEmailAndPassword`, and `signInWithEmailAndPassword` inside `AuthProvider`.
- **Protected Routes:** `ProtectedRoute` checks `user` and `loading` from `useAuth()` and redirects unauthenticated visitors to `/login` using `<Navigate replace />` before rendering `/cart` or `/orders`.
- **Auth-Scoped Data:** Tying user actions and saved data to `user.uid` isolates each student's session and orders.

## Week 6

### 1. Order Placement Flow
When I click **Place order** inside `CheckoutForm`, it calls `handlePlaceOrder(details)` in `CartPage.jsx`, which passes the current `user`, `cart`, and delivery details into `placeOrders(user, cart, details)` inside `src/services/orders.js`. Inside `placeOrders`, items are grouped by `vendorId` using a `Map`, and a `writeBatch` writes one document per vendor into the top-level `orders` collection with `status: 'Received'` and `createdAt: serverTimestamp()`. Once `batch.commit()` succeeds, `CartPage` calls `clearCart()` and navigates to `/orders`. I never call `setOrders` manually because `useMyOrders` sets up a live `onSnapshot` listener via `subscribeToMyOrders`, which automatically receives the new document from Firestore and updates the UI.

### 2. Why `orders` is Top-Level and Copies Snapshots
Making `orders` a top-level collection allows both a student (querying `where('studentUid', '==', uid)`) and a vendor (querying `where('vendorId', '==', id)`) to read orders directly without deep nested queries across multiple subcollections. Each order document copies `vendorName`, item `name`, and `price` as a point-in-time snapshot so that if a vendor later edits a dish price or renames an item in their menu subcollection, historical receipts and totals remain accurate.

### 3. Personal Feature (Recently Viewed)
My personal feature (Digit 9: Recently Viewed) stores data at the Firestore path `recent/{uid}` with an `items` array containing objects with `id`, `name`, and `location`. It is read live inside `src/services/recent.js` using:
`onSnapshot(doc(db, 'recent', uid), (snap) => { ... })`

## Week 7

Building and deploying CampusEats demonstrated that frontend route guards alone do not secure a cloud application; server-side Firestore Security Rules must explicitly validate user roles (request.auth.uid), document ownership (ownerUid), and allowed field updates (diff().affectedKeys()) to prevent unauthorized reads or writes. Testing end-to-end workflows across distinct user roles uncovered integration mismatches—such as missing vendorId metadata on cart items, Firestore composite index dependencies, and inconsistent status labels (Collected vs. Completed)—that only surface during multi-role testing. Finally, deploying the Vite production build (dist) with SPA rewrites to /index.html and verifying authorised domains reinforced the importance of aligning local build configurations with live Firebase Hosting and Authentication settings.