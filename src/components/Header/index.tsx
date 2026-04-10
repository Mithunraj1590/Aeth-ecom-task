"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { removeFromCart } from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

type MegaColumn = {
  title: string;
  href: string;
  links: { label: string; href: string }[];
};

const MEGA_COLUMNS: MegaColumn[] = [
  {
    title: "Women",
    href: "/shop/women",
    links: [
      { label: "New arrivals", href: "/shop/women/new" },
      { label: "Clothing", href: "/shop/women/clothing" },
      { label: "Shoes", href: "/shop/women/shoes" },
      { label: "Accessories", href: "/shop/women/accessories" },
    ],
  },
  {
    title: "Men",
    href: "/shop/men",
    links: [
      { label: "New arrivals", href: "/shop/men/new" },
      { label: "Clothing", href: "/shop/men/clothing" },
      { label: "Shoes", href: "/shop/men/shoes" },
      { label: "Accessories", href: "/shop/men/accessories" },
    ],
  },
  {
    title: "Featured",
    href: "/shop",
    links: [
      { label: "Bestsellers", href: "/shop/bestsellers" },
      { label: "Editorial", href: "/editorial" },
      { label: "Gift guide", href: "/gifts" },
    ],
  },
  {
    title: "Shop by Category",
    href: "/shop/category",
    links: [
      { label: "Casual", href: "/shop/category?style=casual" },
      { label: "Formal", href: "/shop/category?style=formal" },
      { label: "Party", href: "/shop/category?style=party" },
      { label: "Gym", href: "/shop/category?style=gym" },
    ],
  },
];

const NAV_LINKS = [
  { label: "On Sale", href: "/on-sale" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Brands", href: "/brands" },
] as const;

const menuText = "text-black";

function normalizePath(href: string): string {
  const [path] = href.split("?");
  const clean = path.split("#")[0] ?? "/";
  return clean === "" ? "/" : clean;
}

function isPathActive(pathname: string, href: string): boolean {
  const target = normalizePath(href);
  if (target === "/") return pathname === "/";
  return pathname === target || pathname.startsWith(`${target}/`);
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      {open ? (
        <>
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.375 20.25C9.375 20.6208 9.26503 20.9834 9.059 21.2917C8.85298 21.6 8.56014 21.8404 8.21753 21.9823C7.87492 22.1242 7.49792 22.1613 7.1342 22.089C6.77049 22.0166 6.4364 21.838 6.17417 21.5758C5.91195 21.3136 5.73337 20.9795 5.66103 20.6158C5.58868 20.2521 5.62581 19.8751 5.76773 19.5325C5.90964 19.1899 6.14996 18.897 6.45831 18.691C6.76665 18.485 7.12916 18.375 7.5 18.375C7.99728 18.375 8.47419 18.5725 8.82582 18.9242C9.17745 19.2758 9.375 19.7527 9.375 20.25ZM17.25 18.375C16.8792 18.375 16.5166 18.485 16.2083 18.691C15.9 18.897 15.6596 19.1899 15.5177 19.5325C15.3758 19.8751 15.3387 20.2521 15.411 20.6158C15.4834 20.9795 15.662 21.3136 15.9242 21.5758C16.1864 21.838 16.5205 22.0166 16.8842 22.089C17.2479 22.1613 17.6249 22.1242 17.9675 21.9823C18.3101 21.8404 18.603 21.6 18.809 21.2917C19.015 20.9834 19.125 20.6208 19.125 20.25C19.125 19.7527 18.9275 19.2758 18.5758 18.9242C18.2242 18.5725 17.7473 18.375 17.25 18.375ZM22.0753 7.08094L19.5169 15.3966C19.3535 15.9343 19.0211 16.4051 18.569 16.739C18.1169 17.0729 17.5692 17.2521 17.0072 17.25H7.77469C7.2046 17.2482 6.65046 17.0616 6.1953 16.7183C5.74015 16.3751 5.40848 15.8936 5.25 15.3459L2.04469 4.125H1.125C0.826631 4.125 0.540483 4.00647 0.329505 3.7955C0.118526 3.58452 0 3.29837 0 3C0 2.70163 0.118526 2.41548 0.329505 2.2045C0.540483 1.99353 0.826631 1.875 1.125 1.875H2.32687C2.73407 1.87626 3.12988 2.00951 3.45493 2.25478C3.77998 2.50004 4.01674 2.84409 4.12969 3.23531L4.81312 5.625H21C21.1761 5.62499 21.3497 5.6663 21.5069 5.74561C21.664 5.82492 21.8004 5.94001 21.905 6.08164C22.0096 6.22326 22.0795 6.38746 22.1091 6.56102C22.1387 6.73458 22.1271 6.91266 22.0753 7.08094ZM19.4766 7.875H5.45531L7.41375 14.7281C7.43617 14.8065 7.48354 14.8755 7.54867 14.9245C7.6138 14.9736 7.69315 15.0001 7.77469 15H17.0072C17.0875 15.0002 17.1656 14.9746 17.2303 14.927C17.2949 14.8794 17.3426 14.8123 17.3662 14.7356L19.4766 7.875Z" fill="black"/>
</svg>

  );
}

function UserIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 1.875C9.99747 1.875 8.0399 2.46882 6.37486 3.58137C4.70981 4.69392 3.41206 6.27523 2.64572 8.12533C1.87939 9.97543 1.67888 12.0112 2.06955 13.9753C2.46023 15.9393 3.42454 17.7435 4.84055 19.1595C6.25656 20.5755 8.06066 21.5398 10.0247 21.9305C11.9888 22.3211 14.0246 22.1206 15.8747 21.3543C17.7248 20.5879 19.3061 19.2902 20.4186 17.6251C21.5312 15.9601 22.125 14.0025 22.125 12C22.122 9.3156 21.0543 6.74199 19.1562 4.84383C17.258 2.94567 14.6844 1.87798 12 1.875ZM7.45969 18.4284C7.98195 17.7143 8.66528 17.1335 9.45418 16.7331C10.2431 16.3327 11.1153 16.124 12 16.124C12.8847 16.124 13.7569 16.3327 14.5458 16.7331C15.3347 17.1335 16.0181 17.7143 16.5403 18.4284C15.2134 19.3695 13.6268 19.875 12 19.875C10.3732 19.875 8.78665 19.3695 7.45969 18.4284ZM9.375 11.25C9.375 10.7308 9.52896 10.2233 9.8174 9.79163C10.1058 9.35995 10.5158 9.0235 10.9955 8.82482C11.4751 8.62614 12.0029 8.57415 12.5121 8.67544C13.0213 8.77672 13.489 9.02673 13.8562 9.39384C14.2233 9.76096 14.4733 10.2287 14.5746 10.7379C14.6759 11.2471 14.6239 11.7749 14.4252 12.2545C14.2265 12.7342 13.8901 13.1442 13.4584 13.4326C13.0267 13.721 12.5192 13.875 12 13.875C11.3038 13.875 10.6361 13.5984 10.1438 13.1062C9.65157 12.6139 9.375 11.9462 9.375 11.25ZM18.1875 16.8694C17.4583 15.9419 16.5289 15.1914 15.4688 14.6737C16.1444 13.9896 16.6026 13.1208 16.7858 12.1769C16.9689 11.2329 16.8688 10.2558 16.498 9.36861C16.1273 8.4814 15.5024 7.72364 14.702 7.19068C13.9017 6.65771 12.9616 6.37334 12 6.37334C11.0384 6.37334 10.0983 6.65771 9.29797 7.19068C8.49762 7.72364 7.87275 8.4814 7.50198 9.36861C7.13121 10.2558 7.0311 11.2329 7.21424 12.1769C7.39739 13.1208 7.85561 13.9896 8.53125 14.6737C7.4711 15.1914 6.54168 15.9419 5.8125 16.8694C4.89661 15.7083 4.32614 14.3129 4.1664 12.8427C4.00665 11.3725 4.2641 9.88711 4.90925 8.55644C5.55441 7.22578 6.5612 6.10366 7.81439 5.31855C9.06757 4.53343 10.5165 4.11703 11.9953 4.11703C13.4741 4.11703 14.9231 4.53343 16.1762 5.31855C17.4294 6.10366 18.4362 7.22578 19.0814 8.55644C19.7265 9.88711 19.984 11.3725 19.8242 12.8427C19.6645 14.3129 19.094 15.7083 18.1781 16.8694H18.1875Z" fill="black"/>
</svg>

  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const [headerEntered, setHeaderEntered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMegaOpen, setMobileMegaOpen] = useState(false);
  const [megaMenuTop, setMegaMenuTop] = useState(0);
  const [desktopMegaOpen, setDesktopMegaOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const cartDropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const megaCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const navId = useId();
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((s) => s.cart.items);
  const cartItemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const clearMegaCloseTimer = useCallback(() => {
    if (megaCloseTimerRef.current) {
      clearTimeout(megaCloseTimerRef.current);
      megaCloseTimerRef.current = null;
    }
  }, []);

  const openDesktopMega = useCallback(() => {
    clearMegaCloseTimer();
    setDesktopMegaOpen(true);
  }, [clearMegaCloseTimer]);

  const scheduleCloseDesktopMega = useCallback(() => {
    clearMegaCloseTimer();
    megaCloseTimerRef.current = setTimeout(() => {
      setDesktopMegaOpen(false);
      megaCloseTimerRef.current = null;
    }, 220);
  }, [clearMegaCloseTimer]);

  useEffect(() => () => clearMegaCloseTimer(), [clearMegaCloseTimer]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeaderEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    clearMegaCloseTimer();
    setDesktopMegaOpen(false);
    setMobileMegaOpen(false);
  }, [pathname, clearMegaCloseTimer]);

  useEffect(() => {
    if (!desktopMegaOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        clearMegaCloseTimer();
        setDesktopMegaOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [desktopMegaOpen, clearMegaCloseTimer]);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateMegaTop = () => {
      const rect = header.getBoundingClientRect();
      setMegaMenuTop(Math.round(rect.bottom));
      document.documentElement.style.setProperty(
        "--header-height",
        `${Math.round(header.offsetHeight)}px`,
      );
    };

    updateMegaTop();
    const ro = new ResizeObserver(updateMegaTop);
    ro.observe(header);
    window.addEventListener("resize", updateMegaTop);
    document.addEventListener("scroll", updateMegaTop, true);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateMegaTop);
      document.removeEventListener("scroll", updateMegaTop, true);
      document.documentElement.style.removeProperty("--header-height");
    };
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileMegaOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen, closeMobile]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const el = mobileMenuRef.current;
    if (!el) return;
    const focusable = el.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const trap = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Tab" || focusable.length === 0) return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    el.addEventListener("keydown", trap);
    return () => el.removeEventListener("keydown", trap);
  }, [mobileOpen]);

  useEffect(() => {
    if (!cartOpen) return;
    const onPointerDown = (e: globalThis.MouseEvent) => {
      if (!cartDropdownRef.current?.contains(e.target as Node)) {
        setCartOpen(false);
      }
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!userOpen) return;
    const onPointerDown = (e: globalThis.MouseEvent) => {
      if (!userDropdownRef.current?.contains(e.target as Node)) {
        setUserOpen(false);
      }
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setUserOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [userOpen]);

  const onSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setSearchOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full overflow-visible bg-white transition-all duration-500 ease-out motion-reduce:transition-none ${
        headerEntered ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
      } ${
        isHomePage ? "border-b border-transparent shadow-none" : "border-b border-border shadow-none"
      }`}
    >
      <div className="container py-3 sm:py-3.5 lg:py-4">
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-xl tracking-tight text-black sm:text-2xl lg:text-[1.35rem] xl:text-2xl"
          >
           <Image src="/logo.png" alt="Logo" width={160} height={22} />
          </Link>

          {/* Desktop nav + megamenu */}
          <nav
            className="hidden flex-1 items-center gap-1 lg:flex lg:gap-0 xl:gap-1"
            aria-label="Main"
          >
            <div
              className="relative"
              onMouseEnter={openDesktopMega}
              onMouseLeave={scheduleCloseDesktopMega}
            >
              <Link
                href="/shop"
                className={`flex items-center gap-1 rounded-md px-3 py-2 text-sm hover:bg-muted xl:px-4 xl:text-[0.9375rem] ${menuText} ${
                  isPathActive(pathname, "/shop") ? "bg-muted font-medium" : "font-normal"
                }`}
                onFocus={openDesktopMega}
              >
                Shop
                <ChevronDownIcon />
              </Link>
              <div
                id="desktop-shop-mega"
                className={`fixed left-0 right-0 z-40 w-full max-w-none shadow-lg transition-[opacity,transform] duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none max-lg:hidden ${
                  desktopMegaOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-2 opacity-0"
                }`}
                style={{ top: Math.max(0, megaMenuTop - 10) }}
                role="region"
                aria-label="Shop categories"
                aria-hidden={!desktopMegaOpen}
                onMouseEnter={openDesktopMega}
                onMouseLeave={scheduleCloseDesktopMega}
                onFocus={openDesktopMega}
                onBlur={(e) => {
                  if (
                    !e.currentTarget.contains(e.relatedTarget as Node | null)
                  ) {
                    scheduleCloseDesktopMega();
                  }
                }}
              >
                {/* Invisible hit area bridges the gap under the nav row */}
                <div className="h-2.5 shrink-0 bg-transparent" aria-hidden />
                <div className="border-b border-border bg-white">
                  <div className="container grid gap-8 py-8 lg:grid-cols-3 xl:gap-10">
                    {MEGA_COLUMNS.map((col) => (
                      <div key={col.title}>
                        <Link
                          href={col.href}
                          className={`text-sm font-normal hover:underline ${menuText}`}
                        >
                          {col.title}
                        </Link>
                        <ul className="mt-4 space-y-2">
                          {col.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                className={`text-sm hover:underline ${menuText}`}
                              >
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm hover:bg-muted xl:px-4 xl:text-[0.9375rem] ${menuText} ${
                  isPathActive(pathname, item.href) ? "bg-muted font-medium" : "font-normal"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Search — desktop / tablet */}
          <div className="hidden min-w-0 flex-1 md:block md:max-w-[220px] lg:max-w-[260px] xl:max-w-md xxl:max-w-lg">
            <form role="search" className="relative w-full">
              <label htmlFor="header-search" className="sr-only">
                Search products
              </label>
              <span
                className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${menuText}`}
              >
                <SearchIcon />
              </span>
              <input
                id="header-search"
                type="search"
                name="q"
                placeholder="Search…"
                className="h-10 w-full rounded-full border border-border bg-muted py-2 pl-11 pr-4 text-sm text-black placeholder:text-black/45 transition-shadow focus:border-black focus:bg-white focus:outline-none focus:ring-none"
              />
            </form>
          </div>

          {/* Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              type="button"
              className={`flex h-10 w-10 items-center justify-center rounded-md border border-transparent hover:bg-muted md:hidden ${menuText}`}
              aria-expanded={searchOpen}
              aria-controls="mobile-search-panel"
              aria-label={searchOpen ? "Close search" : "Open search"}
              onClick={() => setSearchOpen((s) => !s)}
            >
              <SearchIcon />
            </button>

            <div ref={cartDropdownRef} className="relative">
              <button
                type="button"
                className={`relative flex h-10 w-10 items-center justify-center rounded-md border border-transparent hover:bg-muted ${menuText}`}
                aria-label={
                  cartItemCount > 0
                    ? `Cart, ${cartItemCount} item${cartItemCount === 1 ? "" : "s"}`
                    : "Shopping cart"
                }
                aria-expanded={cartOpen}
                aria-haspopup="dialog"
                onClick={() => setCartOpen((v) => !v)}
              >
                <CartIcon />
                {cartItemCount > 0 ? (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
                    {cartItemCount > 99 ? "99+" : cartItemCount}
                  </span>
                ) : null}
              </button>

              {cartOpen ? (
                <div
                  className="absolute right-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] rounded-xl border border-black/10 bg-white p-3 shadow-xl"
                  role="dialog"
                  aria-label="Cart items"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="m-0 text-sm font-semibold text-black">Cart</h3>
                    <span className="text-xs text-black/60">{cartItemCount} item{cartItemCount === 1 ? "" : "s"}</span>
                  </div>
                  {cartItems.length === 0 ? (
                    <p className="m-0 py-6 text-center text-sm text-black/55">Your cart is empty.</p>
                  ) : (
                    <>
                      <ul className="m-0 max-h-64 list-none space-y-2 overflow-auto p-0">
                        {cartItems.map((item) => (
                          <li key={item.id} className="flex items-center gap-2 rounded-lg border border-black/10 p-2">
                            <div className="relative h-12 w-12 overflow-hidden rounded-md bg-[#f2f2f2]">
                              <Image src={item.imageSrc} alt={item.title} fill className="object-contain p-1" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="m-0 truncate text-sm font-medium text-black">{item.title}</p>
                              <p className="m-0 text-xs text-black/60">
                                ${item.price} x {item.quantity}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => dispatch(removeFromCart(item.id))}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-black/55 hover:bg-black/5 hover:text-black"
                              aria-label={`Remove ${item.title} from cart`}
                            >
                              x
                            </button>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 border-t border-black/10 pt-3">
                        <div className="mb-3 flex items-center justify-between text-sm">
                          <span className="text-black/70">Subtotal</span>
                          <span className="font-semibold text-black">${cartTotal.toFixed(2)}</span>
                        </div>
                        <Link
                          href="/shop/category"
                          className="btn btn-primary w-full !px-4"
                          onClick={() => setCartOpen(false)}
                        >
                          Continue Shopping
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              ) : null}
            </div>

            <div ref={userDropdownRef} className="relative">
              <button
                type="button"
                className={`flex h-10 w-10 items-center justify-center rounded-md border border-transparent hover:bg-muted ${menuText}`}
                aria-label="Account"
                aria-expanded={userOpen}
                aria-haspopup="menu"
                onClick={() => setUserOpen((v) => !v)}
              >
                <UserIcon />
              </button>

              {userOpen ? (
                <div
                  className="absolute right-0 top-full z-50 mt-2 w-44 rounded-xl border border-black/10 bg-white p-1.5 shadow-xl"
                  role="menu"
                  aria-label="Account menu"
                >
                  <Link
                    href="/account"
                    role="menuitem"
                    className="block rounded-md px-3 py-2 text-sm text-black transition-colors hover:bg-black/5"
                    onClick={() => setUserOpen(false)}
                  >
                    My Account
                  </Link>
                  <Link
                    href="/orders"
                    role="menuitem"
                    className="block rounded-md px-3 py-2 text-sm text-black transition-colors hover:bg-black/5"
                    onClick={() => setUserOpen(false)}
                  >
                    Orders
                  </Link>
                  <Link
                    href="/wishlist"
                    role="menuitem"
                    className="block rounded-md px-3 py-2 text-sm text-black transition-colors hover:bg-black/5"
                    onClick={() => setUserOpen(false)}
                  >
                    Wishlist
                  </Link>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-transparent hover:bg-muted lg:hidden ${menuText}`}
              aria-expanded={mobileOpen}
              aria-controls={navId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <MenuIcon open={mobileOpen} />
            </button>
          </div>
        </div>

        {/* Mobile & small search row (< md) */}
        <div
          id="mobile-search-panel"
          className={searchOpen ? "mt-3 md:hidden" : "hidden"}
        >
          <form role="search">
            <label htmlFor="header-search-mobile" className="sr-only">
              Search products
            </label>
            <div className="relative">
              <span
                className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${menuText}`}
              >
                <SearchIcon />
              </span>
              <input
                ref={searchInputRef}
                id="header-search-mobile"
                type="search"
                name="q"
                placeholder="Search…"
                onKeyDown={onSearchKeyDown}
                className="h-12 w-full rounded-full border border-border bg-muted py-2 pl-11 pr-4 text-base text-black placeholder:text-black/45 transition-shadow focus:border-black focus:bg-white focus:outline-none focus:ring-2 focus:ring-black/15"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-foreground/40"
            aria-label="Close menu"
            onClick={closeMobile}
          />
          <div
            ref={mobileMenuRef}
            id={navId}
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            className="absolute right-0 top-0 flex h-full w-[min(100%,20rem)] flex-col border-l border-border bg-background shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className={`font-display text-lg ${menuText}`}>Menu</span>
              <button
                type="button"
                className={`flex h-10 w-10 items-center justify-center rounded-md hover:bg-muted ${menuText}`}
                aria-label="Close menu"
                onClick={closeMobile}
              >
                <MenuIcon open />
              </button>
            </div>
            <nav
              className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
              aria-label="Mobile main"
            >
              <button
                type="button"
                className={`flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-base font-medium hover:bg-muted ${menuText} ${
                  isPathActive(pathname, "/shop") ? "bg-muted" : ""
                }`}
                aria-expanded={mobileMegaOpen}
                onClick={() => setMobileMegaOpen((v) => !v)}
              >
                Shop
                <span
                  className={`transition-transform ${mobileMegaOpen ? "rotate-180" : ""}`}
                >
                  <ChevronDownIcon />
                </span>
              </button>
              {mobileMegaOpen ? (
                <div className="border-b border-border pb-4 pl-2">
                  {MEGA_COLUMNS.map((col) => (
                    <div key={col.title} className="mt-4 first:mt-2">
                      <Link
                        href={col.href}
                        className={`text-sm font-semibold ${menuText}`}
                        onClick={closeMobile}
                      >
                        {col.title}
                      </Link>
                      <ul className="mt-2 space-y-1">
                        {col.links.map((l) => (
                          <li key={l.href}>
                            <Link
                              href={l.href}
                              className={`block py-1.5 text-sm ${menuText}`}
                              onClick={closeMobile}
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-md px-3 py-3 text-base font-medium hover:bg-muted ${menuText} ${
                    isPathActive(pathname, item.href) ? "bg-muted" : ""
                  }`}
                  onClick={closeMobile}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
