/**
 * Products: every Orion Theory game and app.
 *
 * Add an entry here to publish a product. Listing pages (/games, /apps), detail
 * pages (/games/[slug], /apps/[slug]), the homepage, the sitemap and structured
 * data all read from this file.
 *
 * Release-state rules (content.md §13):
 *  - Keep `status: 'in-development'` until the Google Play listing is public.
 *  - `status: 'available'` REQUIRES a verified `playStoreUrl` (TypeScript enforces it).
 *  - Only list confirmed features. Never add ratings, download counts, prices or
 *    release dates that are not verified.
 *  - Only add a product once it is real: released, approved, or officially announced.
 */

import type { ImageMetadata } from 'astro';
import wfLevels from '~/assets/what-flag/screen-levels.png';
import wfName from '~/assets/what-flag/screen-name-the-country.png';
import wfMap from '~/assets/what-flag/screen-find-on-map.png';
import wfPaint from '~/assets/what-flag/screen-paint-the-flag.png';
import wfCollected from '~/assets/what-flag/screen-country-collected.png';

export type ProductKind = 'game' | 'app';

export interface FaqItem {
  question: string;
  answer: string;
  /** Use instead of `answer` when the answer contains a link. */
  answerHtml?: string;
}

/** Colour world for a product. Values are CSS colours or tokens. */
export interface ProductTheme {
  /** Artwork / feature background */
  bg: string;
  /** Text and line colour on `bg` */
  ink: string;
  /** Accent used sparingly on `bg` */
  accent: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface ProductBase {
  kind: ProductKind;
  slug: string;
  name: string;
  /** One-line promise, shown large. */
  promise: string;
  /** One or two sentences for listings. */
  summary: string;
  /** Paragraph for the detail page. */
  description: string;
  /** e.g. "Quiz / Trivia" */
  category: string;
  /** schema.org applicationCategory — used only once available. */
  applicationCategory: 'GameApplication' | 'UtilitiesApplication' | 'EducationalApplication' | 'ProductivityApplication' | 'MultimediaApplication';
  /** Confirmed features only. */
  features: { title: string; body: string }[];
  platformLabel: string;
  theme: ProductTheme;
  /**
   * Original key artwork. `'what-flag'` maps to a built-in illustration; any
   * other product supplies a real image.
   */
  artwork: 'what-flag' | ImageAsset;
  faq: FaqItem[];
  seo: { title: string; description: string };
  /** Journal posts tagged with this value are shown as related reading. */
  relatedTag: string;
  /** Real screenshots captured from the product itself — never mock-ups. */
  gallery?: { image: ImageMetadata; alt: string }[];
  /** Shown under the gallery, e.g. that the screens come from a build in development. */
  galleryNote?: string;
}

interface UnreleasedProduct extends ProductBase {
  status: 'in-development';
}

interface ReleasedProduct extends ProductBase {
  status: 'available';
  /** Verified public Google Play listing. */
  playStoreUrl: `https://play.google.com/store/apps/details?id=${string}`;
  /** Real app icon (under /public). */
  icon?: ImageAsset;
  /** Only if officially announced. ISO date. */
  releaseDate?: string;
  /** Extra rows for the facts strip, taken from the store listing. */
  storeFacts?: { term: string; value: string }[];
}

export type Product = UnreleasedProduct | ReleasedProduct;

export const products: Product[] = [
  {
    kind: 'game',
    slug: 'what-flag',
    name: 'What Flag',
    // Live since 26 November 2026 as "What Flag - World Flag Quiz" (checked on Google Play).
    status: 'available',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.whatflag.app',
    releaseDate: '2026-11-26',
    storeFacts: [
      { term: 'Price', value: 'Free, with ads and an optional purchase' },
      { term: 'Requires', value: 'Android 7.0 and up' },
    ],
    promise: 'How well do you know the flags of the world?',
    summary: 'Recognize flags, identify countries, and put your world knowledge to the test.',
    description:
      'What Flag turns country-flag recognition into a quick, approachable mobile game. Take a look, make your guess, and see how much of the world you know.',
    category: 'Quiz / Trivia',
    applicationCategory: 'GameApplication',
    features: [
      {
        title: 'A world of flags, one guess at a time.',
        body: 'What Flag is built around a simple idea: make learning and recognizing flags feel like play.',
      },
    ],
    platformLabel: 'Google Play',
    theme: { bg: 'var(--sun)', ink: 'var(--ink)', accent: 'var(--tomato)' },
    artwork: 'what-flag',
    gallery: [
      {
        image: wfLevels,
        alt: 'What Flag level map: a winding Easy path with level 8 ready to play, plus coins, stars and the World, Missions and Awards buttons.',
      },
      {
        image: wfName,
        alt: 'Name the Country challenge: a flag is shown and the player spells the country from letter tiles, with Reveal, Remove and Shuffle helpers.',
      },
      {
        image: wfMap,
        alt: 'Find on the Map challenge: the player has to find Nepal on a world map, with Continent and Zoom helpers.',
      },
      {
        image: wfPaint,
        alt: 'Paint the Flag challenge: the player colours in the flag of Nepal from a palette of colours.',
      },
      {
        image: wfCollected,
        alt: 'Level result: Netherlands collected, showing its capital and continent, coins earned and three stars.',
      },
    ],
    faq: [
      {
        question: 'What is What Flag?',
        answer: 'What Flag is a mobile flag-guessing game from Orion Theory.',
      },
      {
        question: 'Where can I download it?',
        answer: '',
        answerHtml:
          'What Flag is on <a href="https://play.google.com/store/apps/details?id=com.whatflag.app" rel="noopener">Google Play</a>, listed as “What Flag - World Flag Quiz”. It needs Android 7.0 or later.',
      },
      {
        question: 'Is it free?',
        answer:
          'Yes. What Flag is free to play and contains ads. An optional one-time Premium purchase removes all ads and doubles your coin rewards. From version 1.0.3 it also gives you 300 free coins every day.',
      },
      {
        question: 'When was What Flag released?',
        answer: 'What Flag was released on Google Play on 26 November 2026.',
      },
      {
        question: 'Who makes What Flag?',
        answer: 'What Flag is developed and published by Orion Theory.',
      },
    ],
    seo: {
      title: 'What Flag — Flag Quiz Game | Orion Theory',
      description:
        'What Flag is a free flag quiz game for Android from Orion Theory. Name, paint and find all 195 countries. Download it now on Google Play.',
    },
    relatedTag: 'what-flag',
  },
];

export const games = products.filter((p) => p.kind === 'game');
export const apps = products.filter((p) => p.kind === 'app');

export const productPath = (p: Pick<Product, 'kind' | 'slug'>) =>
  `/${p.kind === 'game' ? 'games' : 'apps'}/${p.slug}`;

export function isAvailable(p: Product): p is ReleasedProduct {
  return p.status === 'available';
}

/** Plain-language release line. Never implies availability before release. */
export function releaseLine(p: Product): string {
  return isAvailable(p) ? `Available on ${p.platformLabel}` : `Coming soon to ${p.platformLabel}`;
}

/**
 * The kinds of apps Orion Theory wants to make. These are areas of interest,
 * NOT announced products — the /apps page presents them that way.
 */
export const appDirections = [
  {
    name: 'Productivity',
    body: 'Tools that help you focus, keep time and get things finished.',
    color: 'var(--tomato)',
  },
  {
    name: 'Organization',
    body: 'Simple ways to keep track of the paperwork and plans of everyday life.',
    color: 'var(--sun)',
  },
  {
    name: 'Creativity',
    body: 'Places to collect ideas, images and the things you want to remember.',
    color: 'var(--mint)',
  },
  {
    name: 'Utilities',
    body: 'Dependable everyday helpers that do one job really well.',
    color: 'var(--cream)',
  },
] as const;
