import Image from "next/image";
import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: ["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    links: ["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"],
  },
] as const;

const PAYMENT_METHODS = [
  { src: "/Visa.png", alt: "Visa" },
  { src: "/Mastercard.png", alt: "Mastercard" },
  { src: "/Paypal.png", alt: "PayPal" },
  { src: "/apple-pay.png", alt: "Apple Pay" },
  { src: "/G-Pay.png", alt: "Google Pay" },
] as const;
const SOCIAL_ITEMS = [
  { label: "X", href: "#", icon: XIcon },
  { label: "Facebook", href: "#", icon: FacebookIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "GitHub", href: "#", icon: GithubIcon },
] as const;

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6.75h16a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-9A.75.75 0 0 1 4 6.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="m4 8 8 6 8-6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.658l-5.214-6.817-5.964 6.817H1.68l7.73-8.835L1.254 2.25h6.827l4.713 6.231 5.45-6.231Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M13.5 8.25V6.75c0-.828.672-1.5 1.5-1.5h1.5V2.25H14.25a3.75 3.75 0 0 0-3.75 3.75v2.25H8.25v3h2.25v10.5h3V11.25h2.625l.375-3H13.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.75" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.25" cy="6.75" r="1.125" fill="currentColor" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2.25a9.75 9.75 0 0 0-3.084 19.002c.487.09.666-.21.666-.468 0-.23-.01-1-.015-1.815-2.436.528-3.068-.596-3.263-1.143a3.43 3.43 0 0 0-.963-1.338c-.33-.18-.802-.624-.013-.636.747-.012 1.28.69 1.46.978.855 1.437 2.22 1.032 2.76.786.086-.615.334-1.032.607-1.27-2.16-.24-4.425-1.08-4.425-4.8a3.76 3.76 0 0 1 1.005-2.61 3.48 3.48 0 0 1 .095-2.572s.817-.261 2.675.999a9.14 9.14 0 0 1 4.87 0c1.857-1.26 2.673-.999 2.673-.999.354.81.39 1.698.103 2.572a3.75 3.75 0 0 1 1.004 2.61c0 3.728-2.27 4.56-4.44 4.8.352.303.66.885.66 1.793 0 1.296-.01 2.34-.01 2.662 0 .261.176.564.674.468A9.75 9.75 0 0 0 12 2.25Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="pt-[160px] lg:pt-[100px]">
      <div className="bg-[#f0f0f0]">
        <div className="container relative pt-[132px] sm:pt-[142px] lg:pt-[156px]">
          <section className="absolute inset-x-0 -top-[160px] lg:-top-[100px] rounded-[20px] bg-black px-6 py-7 sm:px-8 md:px-10 md:py-8 lg:px-14 lg:py-9">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
              <h2 className="m-0 text-2xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-[2rem] lg:text-[2.5rem]">
                STAY UPTO DATE ABOUT <br></br>OUR LATEST OFFERS
              </h2>

              <form className="justify-self-stretch md:justify-self-end md:w-full md:max-w-88">
                <div className="flex flex-col gap-3">
                  <label className="relative block">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/50">
                      <EmailIcon />
                    </span>
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      className="h-12 w-full rounded-full border border-transparent bg-white pl-11 pr-4 text-sm text-black placeholder:text-black/45 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/40"
                    />
                  </label>
                  <button type="submit" className="btn h-12 w-full bg-white px-5 text-sm font-medium text-black">
                    Subscribe to Newsletter
                  </button>
                </div>
              </form>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-7 border-b border-black/10 pb-9 sm:gap-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] lg:gap-10">
            <div className="col-span-2 lg:col-span-1">
              <Image src="/logo.png" alt="logo" width={160} height={23} />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/60">
                We have clothes that suits your style and which you&apos;re proud to wear. From women to men.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {SOCIAL_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-label={item.label}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/15 bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                    >
                      <Icon />
                    </Link>
                  );
                })}
              </div>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="m-0 text-sm font-semibold tracking-[0.14em] text-black">{col.title}</h4>
                <ul className="m-0 mt-4 list-none space-y-3 p-0">
                  {col.links.map((label) => (
                    <li key={label}>
                      <Link
                        href="#"
                        className="text-sm text-black/60 transition-colors hover:text-black"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <div className="mt-5 flex flex-col items-center gap-4 pb-5 text-center sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p className="m-0 w-full text-sm text-black/50 sm:w-auto">Shop.co © 2000-2023, All Rights Reserved</p>
            <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0 sm:justify-end">
              {PAYMENT_METHODS.map((item) => (
                <li
                  key={item.src}
                  className="flex h-9 items-center justify-center rounded-md border border-black/10 bg-white px-2.5 py-1 sm:h-10 sm:px-3"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={56}
                    height={24}
                    className="h-5 w-auto max-w-[3.25rem] object-contain object-center sm:h-6 sm:max-w-[4rem]"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
