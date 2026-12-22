# SOVEN

**Live demo:** https://soven-ten.vercel.app/

> Everyday things. Anything but ordinary.

SOVEN is a single-page storefront built with vanilla JavaScript, Tailwind CSS and Vite. It uses DummyJSON for products, Firebase Authentication for accounts and Cloud Firestore for each user's cart.

## Features

- Browse a responsive product grid using the products returned by DummyJSON.
- Open product details to see the description, price, stock and reviews.
- Sign in, register, request a password reset link or use the guest login.
- Add products to the cart, change quantities, remove items or clear the cart.
- Keep cart quantities in Firestore across sessions.
- See cart totals and stock limits. Checkout is disabled and no payment gateway is connected.

## Run locally

Install Node.js and npm. Vite 8 requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/momenabdelhady16/soven.git
cd soven
npm install
npm run dev
```

If you already have the project, run `npm install` and `npm run dev` from its root. Open the address printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Firebase setup

The app reads its Firebase configuration from `src/config/firebase.js`. To use your own project:

1. Create a Firebase project and register a web app.
2. Enable Email/Password in Firebase Authentication.
3. Create a Cloud Firestore database and configure access for users' cart documents.
4. Replace the `firebaseConfig` values with your web app's configuration.

Guest login uses the public account configured in `src/model/model.js`. It requires that account to exist in the Firebase project.

## Navigation

The router uses URL hashes, so the app can be served as a static site.

| Route | Page |
| --- | --- |
| `#/home` | Product catalog |
| `#/product/:id` | Product details and reviews |
| `#/cart` | Cart, available after sign-in |
| `#/login` | Sign in and guest login |
| `#/register` | Create an account |
| `#/reset-password` | Request a password reset link |
| `#/notfound` | Page not found |

Opening the cart while signed out redirects to login. The router redirects signed-in users away from the authentication pages.

## Project structure

```text
├── index.html
├── vite.config.js
├── css/style.css
├── public/assets/             # Logos, favicon and background image
└── src/
    ├── main.js                # Initializes the app and supplies controller dependencies
    ├── router.js              # Hash routes and redirects
    ├── config/firebase.js     # Firebase app, Auth and Firestore initialization
    ├── controller/controller.js
    ├── model/model.js         # State, product cache and application operations
    ├── services/
    │   ├── authservice.js      # Firebase Authentication operations
    │   ├── cartservice.js      # Firestore cart operations
    │   └── productsservice.js  # DummyJSON requests
    ├── utils/escapehtml.js    # Shared HTML escaping helpers
    └── views/
        ├── view.js            # Page assembly, navigation and rendering
        ├── homeview.js        # Catalog, product details and reviews
        ├── cartview.js        # Cart rows and totals
        ├── loginview.js
        ├── registerview.js
        ├── forgetview.js      # Password reset
        ├── notfoundview.js
        └── toastview.js
```

## How it works

The controller handles browser events and coordinates the model, router and views. The model stores application state, notifies subscribers when it changes and caches product responses. Product strings are escaped in the model before being passed to views.

Firestore stores cart quantities under `users/{uid}/cart/{productId}`. The model keeps a temporary copy of the cart and loads product details by ID when preparing the cart page. Cart changes are written through the cart service and the local copy is refreshed.

The UI uses Tailwind CSS 4 through the Vite plugin, with Manrope from Google Fonts and Font Awesome icons from a CDN.
