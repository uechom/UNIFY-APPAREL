# Unify Apparel Architecture

## Overview
Unify Apparel is a single-page React + TypeScript storefront using Vite and React Router.  
The current implementation is fully client-side and persists user cart and contact submissions in `localStorage`.

## Technology Stack
- **Frontend:** React 18, TypeScript
- **Routing:** React Router 6
- **Build tool:** Vite 5
- **Persistence:** Browser `localStorage` (no backend/API yet)

## Data Flow Diagram
```mermaid
flowchart LR
    U[User] --> UI[React UI Pages]
    UI --> APP[App State Logic]
    APP --> CART[(localStorage: unifyApparelCart)]
    APP --> CONTACT[(localStorage: unifyApparelContactMessages)]
    CART --> APP
    CONTACT --> APP
    APP --> UI
```

## Entity Relationship Diagram
```mermaid
erDiagram
    PRODUCT {
      string id PK
      string name
      string gender
      string season
      number price
      string image
    }

    CART_ITEM {
      string productId FK
      number quantity
    }

    CONTACT_SUBMISSION {
      string firstName
      string lastName
      string email
      string phone
      string location
      string comments
      string submittedAt
    }

    PRODUCT ||--o{ CART_ITEM : referenced_by
```

## Component Diagram
```mermaid
flowchart TB
    MAIN[main.tsx] --> ROUTER[BrowserRouter]
    ROUTER --> APP[App]

    APP --> HEADER[Top Navigation]
    APP --> ROUTES[Routes]
    APP --> FOOTER[SiteFooter]

    ROUTES --> HOME[HomePage]
    ROUTES --> SHOP[ShopPage]
    ROUTES --> ABOUT[AboutPage]
    ROUTES --> CONTACT[ContactPage]
    ROUTES --> CHECKOUT[CheckoutPage]

    APP --> LOGO[BrandLogo]
    SHOP --> ICON[CartIcon]
```

## Module Dependency Diagram
```mermaid
flowchart LR
    REACT[react] --> MAIN[main.tsx]
    REACTDOM[react-dom/client] --> MAIN
    RRD[react-router-dom] --> MAIN
    RRD --> APP[App.tsx]
    MAIN --> APP
    APP --> STYLES[styles.css]
    APP --> STORAGE[window.localStorage]
```

## Route Map
- `/` → `HomePage`
- `/shop` → `ShopPage`
- `/about-us` → `AboutPage`
- `/contact-us` → `ContactPage`
- `/checkout` → `CheckoutPage`
- `/order` → redirects to `/checkout`
- `*` → redirects to `/`

## State & Persistence
- `cart: CartItem[]` lives in `App.tsx` state.
- Cart is initialized from and synced to `localStorage` (`unifyApparelCart`).
- Contact form submissions are appended to `localStorage` (`unifyApparelContactMessages`).

## Architectural Notes
- Monolithic UI module (`App.tsx`) currently contains routing, page components, shared UI, data models, and state logic.
- No server-side validation or API persistence exists yet.
- Suitable next evolution: split pages/components into dedicated modules and introduce backend services for orders/contact workflows.
