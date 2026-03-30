# Unify Apparel

Unify Apparel is a React + TypeScript single-page storefront that includes:

- Category-based shopping (Men, Women, Boys, Girls)
- Seasonal filtering (Summer, Winter, Spring, Sports wears)
- Cart and checkout summary flow
- Contact form submission
- Responsive marketing and footer sections

## Stack

- React 18
- TypeScript 5
- React Router 6
- Vite 5

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Scripts

- `npm run dev` - starts Vite dev server
- `npm run typecheck` - runs TypeScript project checks
- `npm run build` - typechecks and builds production bundle
- `npm run preview` - serves built files locally

## Project Structure

```text
.
├── index.html
├── src
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── package.json
├── tsconfig*.json
└── vite.config.ts
```

## Routing

Defined in `src/App.tsx` using React Router:

- `/` - Home
- `/shop` - Product browsing and add-to-cart
- `/about-us` - About page
- `/contact-us` - Contact form
- `/checkout` - Cart checkout summary
- `/order` - Redirects to `/checkout`
- `*` - Redirects to `/`

## State and Data Handling

- Cart data is managed with React state and persisted to `localStorage` using key: `unifyApparelCart`.
- Contact submissions are saved to `localStorage` using key: `unifyApparelContactMessages`.
- Product catalog is currently static and defined directly in `App.tsx`.

## Security Notes

- No backend/API is currently used; data remains client-side.
- `localStorage` is not suitable for sensitive personal data.
- Suggested next hardening steps:
  1. Move contact submissions to a secure backend endpoint.
  2. Add server-side validation and sanitization.
  3. Enforce a strict Content Security Policy (CSP).
  4. Keep dependencies patched with regular `npm audit` checks.

## Maintenance Guidance

- Keep route/component logic modular if features expand (e.g., split large `App.tsx` into page/components folders).
- Add form validation rules beyond required fields (email/phone formatting).
- Add unit/integration tests as the project grows.
