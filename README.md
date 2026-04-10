# Shop.co Frontend

A modern e-commerce storefront built with Next.js App Router, React 19, Tailwind CSS v4, and TypeScript.

The project includes:
- Responsive homepage widgets (banner, brand strip, new arrivals, top selling, browse by style, happy customers)
- Product category listing page with filter sidebar, mobile filter drawer, and pagination
- Header mega menu with active route highlighting
- Product card hover add-to-cart action with Redux cart dropdown
- Smooth scroll and scroll-triggered animations

## Tools Used

- [Next.js 16](https://nextjs.org/) (App Router, Server + Client Components)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/)
- [Swiper](https://swiperjs.com/) (product/testimonial sliders)
- [AOS](https://michalsnik.github.io/aos/) (scroll animations)
- [Lenis](https://lenis.darkroom.engineering/) (smooth scrolling)

## Environment Variables

Create a `.env` file in the project root:

```env
PRODUCTS_API_URL=https://dummyjson.com/products
```

`PRODUCTS_API_URL` is required for product fetching in home and category pages.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - start local development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - run lint checks

## Project Structure (High Level)

- `src/app` - routes, layout, global styles
- `src/components` - reusable UI components
- `src/widgets` - page-level sections/widgets
- `src/lib` - data-fetching and mapping utilities
- `src/store` - Redux store and slices
- `src/providers` - client providers (Redux, AOS, Lenis)



## Design File

https://www.figma.com/community/file/1273571982885059508