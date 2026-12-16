# Aurel & Moss

An editorial-style perfume shop, built as a front-end portfolio project. The brand, products and prices are fictional, and nothing is for sale.

![Home page](docs/screenshots/home.png)

**Live demo:** https://perfume-store-lovat.vercel.app/

## Contents

- [About the project](#about-the-project)
- [Screenshots](#screenshots)
- [Features](#features)
- [Built with](#built-with)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Deployment](#deployment)
- [Limitations](#limitations)
- [Credits](#credits)

## About the project

The goal was a shop that feels more like a magazine than a standard store template: large type, photography first, and motion that follows the scroll.

## Screenshots

| Shop | Product |
| --- | --- |
| ![Shop page with a grid of perfumes](docs/screenshots/shop.png) | ![Product page with sizes and scent notes](docs/screenshots/product.png) |

| Scent Finder | Scent Finder result |
| --- | --- |
| ![First question of the scent quiz](docs/screenshots/scent-finder.png) | ![Recommended perfume with reasons](docs/screenshots/scent-result.png) |

| About | Mobile |
| --- | --- |
| ![About page](docs/screenshots/about.png) | <img src="docs/screenshots/mobile.png" alt="Home page on a narrow screen" width="300"> |

## Features

- **Home:** a hero that changes colour with the featured perfume, and full-screen product panels that slide over one another
- **Shop:** filter by scent family, note, size and price, and sort the results; filters are kept in the URL
- **Product pages:** size selection with live pricing, and top, heart and base notes that link to similar scents
- **Scent Finder:** a four-question quiz that recommends a perfume and explains why; answers are kept in the URL
- **Cart:** quantity controls, saved in the browser with `localStorage`
- **Checkout:** a demo form that sends nothing and takes no payment
- **Motion:** turned off for visitors who prefer reduced motion
- **Responsive:** layouts for desktop and mobile
- Prices in Philippine pesos

## Built with

- [React](https://react.dev/) and [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [GSAP](https://gsap.com/) with ScrollTrigger and SplitText
- [Lenis](https://lenis.darkroom.engineering/) for smooth scrolling on the home page
- Plain CSS

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or later, or 22.12 or later.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
src/
  components/   Header, footer, hero, product card and image
  context/      Cart state
  data/         Products and quiz questions
  pages/        One component per route
  utils/        Price formatting, page titles, quiz matching
  index.css     All styles
public/images/  Product photos
```

To add or change a perfume, edit `src/data/products.js` and add a photo to `public/images/` named after its `id`, for example `salt-air.jpg`.

## Deployment

The included `vercel.json` lets page links work on [Vercel](https://vercel.com/). Import the repository and deploy with the default Vite settings. Other hosts need their own rule that serves `index.html` for every route.

## Limitations

- There is no backend: products are stored in the code and no orders are placed.
- There are no automated tests.

## Credits

Photos are from [Unsplash](https://unsplash.com/); each source is listed in [CREDITS.md](CREDITS.md). Fonts are Cormorant Garamond and Italiana from Google Fonts.
