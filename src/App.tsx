import { ChangeEvent, FormEvent, JSX, useEffect, useMemo, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";

const brandName = "Unify Apparel";
const CONTACT_STORAGE_KEY = "unifyApparelContactMessages";
const CART_STORAGE_KEY = "unifyApparelCart";
const CUSTOMER_STORAGE_KEY = "unifyApparelCustomers";
const CUSTOMER_SESSION_KEY = "unifyApparelCustomerSession";

type Gender = "Men" | "Women" | "Boys" | "Girls";
type Season = "Summer" | "Winter" | "Spring" | "Sports wears";

type Product = {
  id: string;
  name: string;
  gender: Gender;
  season: Season;
  price: number;
  image: string;
};

type CartItem = {
  productId: string;
  quantity: number;
};

type ContactForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  comments: string;
};

type ContactSubmission = ContactForm & { submittedAt: string };

type CustomerAccount = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  authProvider: "basic" | "google";
  createdAt: string;
};

const shopProducts: Product[] = [
  { id: "men-summer-1", name: "Men Linen Shirt Set", gender: "Men", season: "Summer", price: 69.99, image: "https://loremflickr.com/900/1200/men,fashion,summer?lock=101" },
  { id: "men-winter-1", name: "Men Wool Coat Layer", gender: "Men", season: "Winter", price: 119.99, image: "https://loremflickr.com/900/1200/men,fashion,winter?lock=102" },
  { id: "men-spring-1", name: "Men Spring Utility Jacket", gender: "Men", season: "Spring", price: 89.99, image: "https://loremflickr.com/900/1200/men,fashion,spring?lock=103" },
  { id: "men-sports-1", name: "Men Active Motion Set", gender: "Men", season: "Sports wears", price: 59.99, image: "https://loremflickr.com/900/1200/men,sportswear,fashion?lock=104" },
  { id: "women-summer-1", name: "Women Breezy Co-ord", gender: "Women", season: "Summer", price: 74.99, image: "https://loremflickr.com/900/1200/women,fashion,summer?lock=201" },
  { id: "women-winter-1", name: "Women Winter Knit Set", gender: "Women", season: "Winter", price: 114.99, image: "https://loremflickr.com/900/1200/women,fashion,winter?lock=202" },
  { id: "women-spring-1", name: "Women Spring Trench Edit", gender: "Women", season: "Spring", price: 94.99, image: "https://loremflickr.com/900/1200/women,fashion,spring?lock=203" },
  { id: "women-sports-1", name: "Women Dynamic Sport Fit", gender: "Women", season: "Sports wears", price: 64.99, image: "https://loremflickr.com/900/1200/women,sportswear,fashion?lock=204" },
  { id: "boys-summer-1", name: "Boys Summer Street Set", gender: "Boys", season: "Summer", price: 39.99, image: "https://loremflickr.com/900/1200/boy,kids,fashion,summer?lock=301" },
  { id: "boys-winter-1", name: "Boys Warm Hoodie Pack", gender: "Boys", season: "Winter", price: 49.99, image: "https://loremflickr.com/900/1200/boy,kids,fashion,winter?lock=302" },
  { id: "boys-spring-1", name: "Boys Spring Casual Layer", gender: "Boys", season: "Spring", price: 44.99, image: "https://loremflickr.com/900/1200/boy,kids,fashion,spring?lock=303" },
  { id: "boys-sports-1", name: "Boys Performance Tracks", gender: "Boys", season: "Sports wears", price: 36.99, image: "https://loremflickr.com/900/1200/boy,kids,sportswear?lock=304" },
  { id: "girls-summer-1", name: "Girls Summer Breeze Set", gender: "Girls", season: "Summer", price: 41.99, image: "https://loremflickr.com/900/1200/girl,kids,fashion,summer?lock=401" },
  { id: "girls-winter-1", name: "Girls Cozy Winter Layer", gender: "Girls", season: "Winter", price: 52.99, image: "https://loremflickr.com/900/1200/girl,kids,fashion,winter?lock=402" },
  { id: "girls-spring-1", name: "Girls Spring Urban Mix", gender: "Girls", season: "Spring", price: 45.99, image: "https://loremflickr.com/900/1200/girl,kids,fashion,spring?lock=403" },
  { id: "girls-sports-1", name: "Girls Active Flex Set", gender: "Girls", season: "Sports wears", price: 37.99, image: "https://loremflickr.com/900/1200/girl,kids,sportswear?lock=404" },
];

const featuredCollections = [
  { title: "Men | Summer Edit", description: "Lightweight layering pieces built for sunny city days.", image: shopProducts[0].image },
  { title: "Women | Spring Core", description: "Fresh transitional silhouettes with clean premium finishes.", image: shopProducts[6].image },
  { title: "Kids | Sports Ready", description: "Flexible sportswear for movement, comfort, and style.", image: shopProducts[15].image },
];

const lookbookImages = [shopProducts[1].image, shopProducts[4].image, shopProducts[8].image, shopProducts[12].image];

function BrandLogo(): JSX.Element {
  return (
    <span className="brand-logo" aria-hidden="true">
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="unifyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2d2a26" />
            <stop offset="100%" stopColor="#8f7d66" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill="url(#unifyGradient)" />
        <path d="M12 17l8 14 4-7 4 7 8-14h-4l-4 8-4-8-4 8-4-8z" fill="#f7f5f0" />
      </svg>
    </span>
  );
}

function CartIcon(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4m10 0a2 2 0 1 0 .002 4A2 2 0 0 0 17 18M6.2 6l.3 2H20l-1.8 6.2a2 2 0 0 1-1.9 1.4H8.2a2 2 0 0 1-1.9-1.5L3.6 4H2V2h3.2a1 1 0 0 1 1 .8L6.6 4H22v2z"
      />
    </svg>
  );
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" }).format(amount);
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function HomePage(): JSX.Element {
  return (
    <main className="content">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Unisex Fashion Apparel</p>
          <h1>Elevated everyday wear for every identity.</h1>
          <p>
            Discover premium apparel across Men, Women, Boys and Girls, designed
            for every season and movement.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="primary-link">Shop Collection</Link>
            <Link to="/about-us" className="secondary-link">Our Story</Link>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img src={shopProducts[5].image} alt="Unify apparel hero look" />
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <p className="eyebrow">Featured Collections</p>
          <h2>Curated category picks for every wardrobe</h2>
        </div>
        <div className="collection-grid">
          {featuredCollections.map((item) => (
            <article className="collection-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="collection-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <p className="eyebrow">Lookbook</p>
          <h2>Season-ready styles across all categories</h2>
        </div>
        <div className="lookbook-grid">
          {lookbookImages.map((image, index) => (
            <img key={`${image}-${index}`} src={image} alt={`Fashion lookbook ${index + 1}`} />
          ))}
        </div>
      </section>

      <section className="section-block value-strip">
        <div>
          <h3>Inclusive Sizing</h3>
          <p>Fits designed across body types and identities.</p>
        </div>
        <div>
          <h3>Responsible Fabrics</h3>
          <p>Selected materials with durability and comfort in mind.</p>
        </div>
        <div>
          <h3>Global Delivery</h3>
          <p>Fast dispatch and support for international customers.</p>
        </div>
      </section>
    </main>
  );
}

function AboutPage(): JSX.Element {
  return (
    <main className="content">
      <section className="section-block page-intro">
        <p className="eyebrow">About Us</p>
        <h1>Designing fashion with purpose and inclusivity.</h1>
        <p>
          Unify Apparel crafts modern pieces for Men, Women, Boys and Girls across
          Spring, Summer, Winter, and Sports wears collections.
        </p>
      </section>

      <section className="section-block about-grid">
        <article>
          <h3>Our Story</h3>
          <p>We started with one goal: make versatile everyday fashion accessible to every gender and age group.</p>
        </article>
        <article>
          <h3>Our Mission</h3>
          <p>From design to delivery, we build quality apparel that blends comfort, durability, and timeless style.</p>
        </article>
        <article>
          <h3>Our Promise</h3>
          <p>Better fabric choices, thoughtful production, and excellent customer care at every step.</p>
        </article>
      </section>

      <section className="section-block about-showcase">
        <img src={shopProducts[10].image} alt="Unify apparel about showcase" />
      </section>
    </main>
  );
}

function ContactPage(): JSX.Element {
  const [form, setForm] = useState<ContactForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    comments: "",
  });
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string }>();

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: ContactForm = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      comments: form.comments.trim(),
    };

    if (Object.values(payload).some((value) => !value)) {
      setStatus({ kind: "error", text: "Please complete all required fields." });
      return;
    }

    const existing = readStorage<ContactSubmission>(CONTACT_STORAGE_KEY);
    existing.unshift({ ...payload, submittedAt: new Date().toISOString() });
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(existing));
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
      comments: "",
    });
    setStatus({ kind: "ok", text: "Message sent successfully. Our team will contact you soon." });
  };

  return (
    <main className="content">
      <section className="section-block page-intro">
        <p className="eyebrow">Contact Us</p>
        <h1>We’re here to help.</h1>
        <p>Reach out for support with orders, sizing, shipping, or product details.</p>
      </section>

      <section className="section-block">
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="field-grid">
            <label>
              First Name
              <input type="text" name="firstName" value={form.firstName} onChange={onChange} required />
            </label>
            <label>
              Last Name
              <input type="text" name="lastName" value={form.lastName} onChange={onChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={onChange} required />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" value={form.phone} onChange={onChange} required />
            </label>
            <label className="full-span">
              Location
              <input type="text" name="location" value={form.location} onChange={onChange} required />
            </label>
            <label className="full-span">
              Comments
              <textarea name="comments" rows={5} value={form.comments} onChange={onChange} required />
            </label>
          </div>
          <button type="submit">Submit Inquiry</button>
          {status ? <p className={`status ${status.kind}`}>{status.text}</p> : null}
        </form>
      </section>
    </main>
  );
}

function RegisterPage(): JSX.Element {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });
  const [gmailEmail, setGmailEmail] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string }>();

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveCustomer = (payload: Omit<CustomerAccount, "id" | "createdAt">): boolean => {
    const customers = readStorage<CustomerAccount>(CUSTOMER_STORAGE_KEY);
    const email = normalizeEmail(payload.email);
    if (customers.some((entry) => normalizeEmail(entry.email) === email)) {
      setStatus({ kind: "error", text: "An account with this email already exists." });
      return false;
    }

    const customer: CustomerAccount = {
      ...payload,
      email,
      id: `customer-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    customers.unshift(customer);
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customers));
    return true;
  };

  const onBasicRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password.trim(),
      authProvider: "basic" as const,
    };

    if (Object.values(payload).some((value) => !value)) {
      setStatus({ kind: "error", text: "Please complete all required fields." });
      return;
    }
    if (payload.password.length < 6) {
      setStatus({ kind: "error", text: "Password must be at least 6 characters." });
      return;
    }
    if (!saveCustomer(payload)) {
      return;
    }

    setForm({ firstName: "", lastName: "", email: "", phone: "", password: "" });
    setStatus({ kind: "ok", text: "Registration successful. You can now sign in." });
  };

  const onGmailRegister = () => {
    const email = normalizeEmail(gmailEmail);
    if (!email || !email.endsWith("@gmail.com")) {
      setStatus({ kind: "error", text: "Enter a valid Gmail address to continue." });
      return;
    }

    const nameSeed = email.split("@")[0];
    const inferred = nameSeed
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" ");

    if (!saveCustomer({
      firstName: inferred || "Customer",
      lastName: "",
      email,
      phone: "",
      password: "",
      authProvider: "google",
    })) {
      return;
    }

    setGmailEmail("");
    setStatus({ kind: "ok", text: "Gmail registration successful. You can sign in with Gmail now." });
  };

  return (
    <main className="content">
      <section className="section-block page-intro">
        <p className="eyebrow">Register</p>
        <h1>Create your customer account</h1>
        <p>Register with basic customer information or use your Gmail account instead.</p>
      </section>

      <section className="auth-layout">
        <article className="section-block auth-card">
          <h2>Basic registration</h2>
          <form className="contact-form" onSubmit={onBasicRegister}>
            <div className="field-grid">
              <label>
                First Name
                <input type="text" name="firstName" value={form.firstName} onChange={onChange} required />
              </label>
              <label>
                Last Name
                <input type="text" name="lastName" value={form.lastName} onChange={onChange} required />
              </label>
              <label>
                Email
                <input type="email" name="email" value={form.email} onChange={onChange} required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" value={form.phone} onChange={onChange} required />
              </label>
              <label className="full-span">
                Password
                <input type="password" name="password" value={form.password} onChange={onChange} minLength={6} required />
              </label>
            </div>
            <button type="submit">Create account</button>
          </form>
        </article>

        <article className="section-block auth-card">
          <h2>Register with Gmail</h2>
          <p className="auth-copy">Use your Gmail address to create a customer account quickly.</p>
          <label>
            Gmail address
            <input
              type="email"
              placeholder="you@gmail.com"
              value={gmailEmail}
              onChange={(event) => setGmailEmail(event.target.value)}
            />
          </label>
          <button type="button" className="google-button" onClick={onGmailRegister}>
            Continue with Gmail
          </button>
          <p className="auth-link-line">
            Already registered? <button type="button" className="inline-link-button" onClick={() => navigate("/login")}>Sign in</button>
          </p>
        </article>
      </section>

      {status ? (
        <section className="section-block">
          <p className={`status ${status.kind}`}>{status.text}</p>
        </section>
      ) : null}
    </main>
  );
}

type LoginPageProps = {
  onLogin: (email: string) => void;
};

function LoginPage({ onLogin }: LoginPageProps): JSX.Element {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gmailEmail, setGmailEmail] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string }>();

  const onBasicSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedEmail = normalizeEmail(email);
    const customers = readStorage<CustomerAccount>(CUSTOMER_STORAGE_KEY);
    const customer = customers.find((entry) => normalizeEmail(entry.email) === normalizedEmail);

    if (!customer) {
      setStatus({ kind: "error", text: "No account found for this email." });
      return;
    }
    if (customer.authProvider !== "basic") {
      setStatus({ kind: "error", text: "This account uses Gmail sign-in. Use the Gmail option below." });
      return;
    }
    if (customer.password !== password.trim()) {
      setStatus({ kind: "error", text: "Incorrect password." });
      return;
    }

    onLogin(customer.email);
    setStatus({ kind: "ok", text: "Signed in successfully." });
    navigate("/");
  };

  const onGmailSignIn = () => {
    const normalizedGmail = normalizeEmail(gmailEmail);
    if (!normalizedGmail || !normalizedGmail.endsWith("@gmail.com")) {
      setStatus({ kind: "error", text: "Enter a valid Gmail address." });
      return;
    }

    const customers = readStorage<CustomerAccount>(CUSTOMER_STORAGE_KEY);
    const existing = customers.find((entry) => normalizeEmail(entry.email) === normalizedGmail);
    if (existing && existing.authProvider !== "google") {
      setStatus({ kind: "error", text: "This email is registered with password sign-in. Use email and password." });
      return;
    }

    if (!existing) {
      const nameSeed = normalizedGmail.split("@")[0];
      const inferred = nameSeed
        .split(/[._-]+/)
        .filter(Boolean)
        .map((part) => part[0].toUpperCase() + part.slice(1))
        .join(" ");

      const customer: CustomerAccount = {
        id: `customer-${Date.now()}`,
        firstName: inferred || "Customer",
        lastName: "",
        email: normalizedGmail,
        phone: "",
        password: "",
        authProvider: "google",
        createdAt: new Date().toISOString(),
      };
      customers.unshift(customer);
      localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customers));
    }

    onLogin(normalizedGmail);
    setStatus({ kind: "ok", text: "Signed in with Gmail successfully." });
    navigate("/");
  };

  return (
    <main className="content">
      <section className="section-block page-intro">
        <p className="eyebrow">Sign In</p>
        <h1>Welcome back</h1>
        <p>Sign in with your registered details or use Gmail.</p>
      </section>

      <section className="auth-layout">
        <article className="section-block auth-card">
          <h2>Email and password</h2>
          <form className="contact-form" onSubmit={onBasicSignIn}>
            <div className="field-grid">
              <label className="full-span">
                Email
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </label>
              <label className="full-span">
                Password
                <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </label>
            </div>
            <button type="submit">Sign in</button>
          </form>
        </article>

        <article className="section-block auth-card">
          <h2>Use Gmail account</h2>
          <p className="auth-copy">Use your Gmail address to sign in. New Gmail users are registered automatically.</p>
          <label>
            Gmail address
            <input
              type="email"
              placeholder="you@gmail.com"
              value={gmailEmail}
              onChange={(event) => setGmailEmail(event.target.value)}
            />
          </label>
          <button type="button" className="google-button" onClick={onGmailSignIn}>
            Continue with Gmail
          </button>
          <p className="auth-link-line">
            New here? <Link to="/register">Create account</Link>
          </p>
        </article>
      </section>

      {status ? (
        <section className="section-block">
          <p className={`status ${status.kind}`}>{status.text}</p>
        </section>
      ) : null}
    </main>
  );
}

type ShopPageProps = {
  products: Product[];
  onAddToCart: (product: Product, quantity: number) => void;
};

function ShopPage({ products, onAddToCart }: ShopPageProps): JSX.Element {
  const [selectedGender, setSelectedGender] = useState<Gender>("Men");
  const [selectedSeason, setSelectedSeason] = useState<Season | "All">("All");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const seasons: Array<Season | "All"> = ["All", "Summer", "Winter", "Spring", "Sports wears"];
  const filteredProducts = products.filter((item) => (
    item.gender === selectedGender && (selectedSeason === "All" || item.season === selectedSeason)
  ));

  const updateQuantityInput = (productId: string, value: number) => {
    const next = Number.isNaN(value) || value < 1 ? 1 : Math.floor(value);
    setQuantities((prev) => ({ ...prev, [productId]: next }));
  };

  return (
    <main className="content">
      <section className="section-block page-intro">
        <p className="eyebrow">Shop</p>
        <h1>Browse by gender and season</h1>
        <p>Choose Men, Women, Boys, or Girls and filter by Summer, Winter, Spring, and Sports wears.</p>
      </section>

      <section className="section-block">
        <div className="shop-filters">
          <div className="gender-pills">
            {(["Men", "Women", "Boys", "Girls"] as Gender[]).map((gender) => (
              <button
                key={gender}
                type="button"
                className={`filter-pill${selectedGender === gender ? " active" : ""}`}
                onClick={() => setSelectedGender(gender)}
              >
                {gender}
              </button>
            ))}
          </div>
          <label className="season-filter">
            Season
            <select value={selectedSeason} onChange={(event) => setSelectedSeason(event.target.value as Season | "All")}>
              {seasons.map((season) => <option key={season} value={season}>{season}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="shop-grid">
        {filteredProducts.map((product) => {
          const quantity = quantities[product.id] ?? 1;
          return (
            <article className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <div className="product-meta">
                <p className="product-tag">{product.gender} • {product.season}</p>
                <h3>{product.name}</h3>
                <p className="product-price">{formatCurrency(product.price)}</p>
                <div className="product-actions">
                  <label>
                    Qty
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(event) => updateQuantityInput(product.id, Number(event.target.value))}
                    />
                  </label>
                  <button type="button" className="add-cart-button" onClick={() => onAddToCart(product, quantity)}>
                    <CartIcon />
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}

type CheckoutPageProps = {
  products: Product[];
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
};

function CheckoutPage({
  products,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}: CheckoutPageProps): JSX.Element {
  const lines = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return product ? { product, quantity: item.quantity, lineTotal: product.price * item.quantity } : null;
    })
    .filter((entry): entry is { product: Product; quantity: number; lineTotal: number } => entry !== null);

  const subTotal = lines.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subTotal === 0 ? 0 : subTotal >= 150 ? 0 : 12.99;
  const total = subTotal + shipping;

  return (
    <main className="content">
      <section className="section-block page-intro">
        <p className="eyebrow">Checkout</p>
        <h1>Your selected items</h1>
        <p>Review quantities and totals before placing your order.</p>
      </section>

      <section className="checkout-layout">
        <div className="section-block">
          <h2>Cart items</h2>
          {lines.length === 0 ? (
            <p>Your cart is empty. Go to <Link to="/shop">Shop</Link> to add items.</p>
          ) : (
            <div className="checkout-items">
              {lines.map(({ product, quantity, lineTotal }) => (
                <article className="checkout-item" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="checkout-item-info">
                    <h3>{product.name}</h3>
                    <p>{product.gender} • {product.season}</p>
                    <p>{formatCurrency(product.price)} each</p>
                  </div>
                  <div className="checkout-item-controls">
                    <label>
                      Qty
                      <input
                        type="number"
                        min={1}
                        value={quantity}
                        onChange={(event) => onUpdateQuantity(product.id, Number(event.target.value))}
                      />
                    </label>
                    <strong>{formatCurrency(lineTotal)}</strong>
                    <button type="button" className="remove-link" onClick={() => onRemoveItem(product.id)}>
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="section-block summary-card">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <strong>{formatCurrency(subTotal)}</strong>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <strong>{shipping === 0 ? "Free" : formatCurrency(shipping)}</strong>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
          <button type="button" disabled={lines.length === 0}>Proceed to payment</button>
        </aside>
      </section>
    </main>
  );
}

function SiteFooter(): JSX.Element {
  return (
    <footer className="site-footer">
      <section className="footer-highlights">
        <article>
          <h3>GOTS-Certified</h3>
          <p>
            We prioritize organic and low-impact fibers. Selected collections are
            crafted with globally recognized textile standards.
          </p>
          <Link to="/about-us">Learn more</Link>
        </article>
        <article>
          <h3>Responsibly Made</h3>
          <p>
            We work with trusted partners and thoughtful production cycles to reduce
            waste while maintaining premium quality.
          </p>
          <Link to="/about-us">Our process</Link>
        </article>
        <article>
          <h3>Free Shipping</h3>
          <p>
            Enjoy free shipping on qualifying orders above €150 and fast dispatch
            on all in-stock items.
          </p>
          <Link to="/checkout">Shipping details</Link>
        </article>
      </section>

      <section className="footer-main">
        <div className="footer-col footer-newsletter">
          <h4>Join our newsletter</h4>
          <p>
            Get style drops, early access offers, and seasonal outfit inspiration
            from the Unify team.
          </p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" aria-label="Email address" />
            <button type="button">Subscribe</button>
          </div>
        </div>

        <div className="footer-col">
          <h4>Retail Partners</h4>
          <p>
            Unify Apparel is stocked by 100+ retail partners across Europe with new
            premium stockists added every season.
          </p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>
            Phone: <a href="tel:+441234567890">+44 1234 567 890</a>
            <br />
            E-mail: <a href="mailto:info@unifyapparel.com">info@unifyapparel.com</a>
          </p>
          <p>
            Support hours:
            <br />
            Monday - Friday: 09:00 - 17:00 CET
            <br />
            Saturday - Sunday: Closed
          </p>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about-us">About Us</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
            <li><Link to="/checkout">Checkout</Link></li>
          </ul>
        </div>
      </section>

      <section className="footer-base">
        <div className="payment-badges" aria-label="Accepted payment methods">
          <span>VISA</span>
          <span>Mastercard</span>
          <span>Apple Pay</span>
          <span>G Pay</span>
        </div>
        <p>Flagship (2023 - 2026) © Unify Apparel</p>
      </section>
    </footer>
  );
}

function readStorage<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function App(): JSX.Element {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem>(CART_STORAGE_KEY));
  const [customerEmail, setCustomerEmail] = useState<string | null>(() => localStorage.getItem(CUSTOMER_SESSION_KEY));
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const activeCustomerName = useMemo(() => {
    if (!customerEmail) {
      return null;
    }
    const customers = readStorage<CustomerAccount>(CUSTOMER_STORAGE_KEY);
    const customer = customers.find((entry) => normalizeEmail(entry.email) === normalizeEmail(customerEmail));
    return customer ? (customer.firstName || customer.email) : customerEmail;
  }, [customerEmail]);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (customerEmail) {
      localStorage.setItem(CUSTOMER_SESSION_KEY, customerEmail);
      return;
    }
    localStorage.removeItem(CUSTOMER_SESSION_KEY);
  }, [customerEmail]);

  const addToCart = (product: Product, quantity: number) => {
    const safeQuantity = Number.isNaN(quantity) || quantity < 1 ? 1 : Math.floor(quantity);
    setCart((prev) => {
      const existing = prev.find((entry) => entry.productId === product.id);
      if (existing) {
        return prev.map((entry) => (
          entry.productId === product.id ? { ...entry, quantity: entry.quantity + safeQuantity } : entry
        ));
      }
      return [...prev, { productId: product.id, quantity: safeQuantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (Number.isNaN(quantity) || quantity <= 0) {
      setCart((prev) => prev.filter((entry) => entry.productId !== productId));
      return;
    }
    const nextQuantity = Math.floor(quantity);
    setCart((prev) => prev.map((entry) => (
      entry.productId === productId ? { ...entry, quantity: nextQuantity } : entry
    )));
  };

  const removeCartItem = (productId: string) => {
    setCart((prev) => prev.filter((entry) => entry.productId !== productId));
  };

  const signOut = () => {
    setCustomerEmail(null);
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <Link className="brand" to="/">
          <BrandLogo />
          <span className="brand-name">{brandName}</span>
        </Link>
        <nav className="main-nav">
          <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Home</NavLink>
          <NavLink to="/shop" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Shop</NavLink>
          <NavLink to="/about-us" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>About Us</NavLink>
          <NavLink to="/contact-us" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Contact Us</NavLink>
          <NavLink to="/checkout" className={({ isActive }) => `nav-link checkout-nav${isActive ? " active" : ""}`}>
            Checkout <span className="cart-badge">{cartCount}</span>
          </NavLink>
          {customerEmail ? (
            <>
              <span className="nav-user">Hi, {activeCustomerName}</span>
              <button type="button" className="nav-signout" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Sign In</NavLink>
              <NavLink to="/register" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>Register</NavLink>
            </>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage products={shopProducts} onAddToCart={addToCart} />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage onLogin={setCustomerEmail} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/checkout"
          element={(
            <CheckoutPage
              products={shopProducts}
              cart={cart}
              onUpdateQuantity={updateCartQuantity}
              onRemoveItem={removeCartItem}
            />
          )}
        />
        <Route path="/order" element={<Navigate to="/checkout" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <SiteFooter />
    </div>
  );
}

export default App;
