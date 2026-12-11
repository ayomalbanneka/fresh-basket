<p align="center">
  <img src="assets/readme/banner.png" alt="Fresh Basket: a grocery shopping app for Sri Lanka, built with React Native, Expo and Supabase" width="100%" />
</p>

<br />

# Fresh Basket

A grocery shopping app for Sri Lanka. You browse fresh produce, dairy, meat and pantry goods, fill a cart priced in rupees, check out with a saved address and a delivery slot, then follow the order from "Placed" to "Delivered".

The app is written in React Native with Expo Router and styled with NativeWind. Supabase handles sign-in and the database, and every user's cart, favourites, orders and addresses are protected by row level security. The product catalogue comes from [DummyJSON](https://dummyjson.com/products), converted to LKR on import.

It started as a Figma design (25 screens plus empty, error and loading states) and was built screen by screen against those frames.

## Features

- Email and password accounts with Supabase Auth, with the session kept across app restarts
- Home with category chips, a featured row and a recommended grid
- Product listing by group, with sorting and an organic filter
- Search with suggestions, recent searches, a top match and filters
- Product detail with rating, sizes, description and quantity
- Favourites and cart saved to your account, with swipe to delete and undo
- Checkout with saved addresses, delivery slots, payment choice and the `FRESH10` promo code
- Orders placed by one database function that prices the cart on the server
- Order history and a status timeline for each order
- Profile with name editing and an address book
- Skeleton loading, an offline screen with retry, and empty states throughout

## Tech stack

| Area                | Tools                                                        |
| ------------------- | ------------------------------------------------------------ |
| App                 | React Native 0.88, Expo SDK 58, Expo Router (typed routes)   |
| Styling             | NativeWind 4 with Tailwind CSS 3, Plus Jakarta Sans          |
| Data                | Supabase (Postgres, Auth, row level security, RPC functions) |
| Server state        | TanStack Query 5                                             |
| Local state         | Zustand 5 with AsyncStorage                                  |
| Motion and gestures | Reanimated 4, Gesture Handler                                |
| Images and icons    | expo-image, Hugeicons, Iconoir                               |
| Design              | Figma                                                        |

## Getting started

### 1. Install

You need a current LTS release of Node.js, plus Expo Go or an Android or iOS emulator.

```bash
git clone https://github.com/ayomalbanneka/fresh-basket.git
cd fresh-basket
npm install
```

### 2. Create the Supabase project

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the SQL Editor, paste the whole of [`supabase/schema.sql`](supabase/schema.sql) and run it. That creates the tables, the policies and the `place_order`, `advance_order` and `set_default_address` functions.
3. Under Authentication, turn off "Confirm email" while you develop, so new accounts can sign in straight away. Turn it back on before a real release.

### 3. Add your keys

Create a `.env` file in the project root. It is git-ignored.

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxxxxxxxxxx
```

Both values are under Project Settings, API. Use the publishable key, never the secret or service role key, because everything prefixed `EXPO_PUBLIC_` ends up inside the app.

### 4. Load the products

```bash
node scripts/import-dummyjson.mjs
```

The script fetches the DummyJSON groceries category, skips pet food, sorts each item into a category, converts USD to LKR at a fixed rate (`USD_TO_LKR` at the top of the script) and writes `scripts/seed-products.sql`. Paste that file into the SQL Editor and run it.

Re-running the seed deletes every product first, and through the foreign keys it also clears everyone's cart and favourites. That is fine in development and something to avoid on a live project.

### 5. Run the app

```bash
npx expo start -c
```

Then press `a` for Android, `i` for iOS, or scan the QR code with Expo Go. The `-c` clears the cache, which you need the first time and after adding new routes.

## How the data moves

Products are public. TanStack Query fetches them once, and the tab layout shows a skeleton or an offline screen until they arrive.

The cart and favourites live in a Zustand store, so every tap updates the screen instantly. A small sync layer (`src/hooks/useShopSync.ts`) loads your saved rows when you sign in, then writes each change to Supabase in the background, in order. Sign out resets the store and pauses syncing, so nothing is deleted by mistake.

Placing an order calls the `place_order` function. It reads your saved cart, prices it from the `products` table, applies the delivery fee and promo, writes the order and its lines, and empties the cart, all in one transaction. The app only sends the slot, payment label and address, so a modified app can't change what an order costs.

Addresses use TanStack Query with the user id in the query key, and that cache is cleared on sign out.

## Project structure

```
fresh-basket/
├── assets/
│   ├── products/          Bundled product art used by onboarding, splash and sample screens
│   └── readme/            README banner
├── supabase/
│   └── schema.sql         Tables, policies and functions
└── src/
    ├── app/               Screens (Expo Router)
    │   ├── (tabs)/        Home, Favourites, Cart, Orders, Profile
    │   ├── product/[id].tsx
    │   ├── order/[id].tsx
    │   ├── address/[id].tsx
    │   └── ...            Splash, onboarding, auth, listing, search, checkout
    ├── components/        Shared UI (ProductCard, QuantityStepper, TabBar and more)
    ├── data/              Types, categories, checkout slots, onboarding copy
    ├── hooks/             useProducts, useShopSync, useAddresses, useCartSummary, useAuthSession
    ├── lib/               Supabase client and query client
    ├── services/          Supabase calls for auth, products, shop, orders and addresses
    ├── store/             Zustand stores
    ├── theme/             Colours and shadows for places that need raw values
    └── utils/             Price formatting, pricing, search, sorting, validation
```

## Scripts

| Command            | What it does               |
| ------------------ | -------------------------- |
| `npm start`        | Starts the Expo dev server |
| `npm run android`  | Starts and opens Android   |
| `npm run ios`      | Starts and opens iOS       |
| `npm run lint`     | Runs ESLint through Expo   |
| `npx tsc --noEmit` | Type-checks the project    |

## Design

The full design lives in Figma: [Fresh Basket, Grocery App](https://www.figma.com/design/m8wrewkNk50u2sHWkf7FHE/Fresh-Basket---Grocery-App?node-id=0-1&t=BB6uSvi1gIrkDToH-1). It has a design system page (colour, spacing and radius variables, text styles, components) and every screen with its states. The app departs from it in a few places. Prices are in LKR, the product card's cart control sits on its own row so long rupee prices fit, and the bakery category was replaced by Pantry and Drinks to match the catalogue.

## Credits

- Product data from [DummyJSON](https://dummyjson.com)
- Typeface: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- Icons from [Hugeicons](https://hugeicons.com) and [Iconoir](https://iconoir.com)

## License

Released under the MIT License. See [LICENSE](LICENSE).

Built by [Ayomal Banneka](https://github.com/ayomalbanneka).
