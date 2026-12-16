import type { Metadata, Viewport } from 'next';
import KitScripts from '@/components/KitScripts';
import { asset, base, SITE_URL } from '@/lib/site';

const TITLE = 'Disfrazate: app de Halloween que te disfraza con IA';
const DESCRIPTION =
  'Buscá un disfraz en tiendas de mentira, compralo en MercadoLibre y mirate disfrazado en escenas absurdas a partir de una sola foto.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL('https://lorengrz.github.io'),
  alternates: { canonical: SITE_URL },
  icons: { icon: { url: asset('favicon.svg'), type: 'image/svg+xml' } },
  openGraph: {
    title: TITLE,
    description: 'Elegís un disfraz, te sacás una foto y la app te muestra disfrazado con IA.',
    type: 'website',
    images: [`${base}/share.jpg`],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#161615',
};

// The :root block exactly as `start.mjs brand` printed it for Disfrazate's own colours (gabarito pairing).
const ROOT_TOKENS = `:root {
  --p-bg: #161615; --p-surface: #262624; --p-ink: #f2f2f2; --p-muted: #a8a8a3;
  --p-accent: #de194b; --p-accent-ink: #ffffff; --p-action: #de194b; --p-action-ink: #ffffff;
  --p-inv-bg: #f2f2f2; --p-inv-surface: #e0e0e0; --p-inv-ink: #161615; --p-inv-muted: #60605f;
  --p-inv-accent: #de194b; --p-inv-accent-ink: #ffffff; --p-inv-action: #de194b; --p-inv-action-ink: #ffffff;
  --font-display: "Gabarito", system-ui, sans-serif;
  --font-text: "Figtree", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`;

// The hero's entrance (motion.md) and the moments' guard, set before the first paint.
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS_GUARD =
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

// The kit's stylesheets in the starter's order, then the fragments' and diagrams' own, then the page's.
const KIT_CSS = [
  'assets/system.css',
  'assets/ui/cards.css',
  'assets/motion/motion.css',
  'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css',
  'assets/icons/icon.css',
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="round"
      data-ground="sage"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400..700&family=Figtree:wght@400..600&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {KIT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={asset(href)} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: ROOT_TOKENS }} />
        <link rel="stylesheet" href={asset('assets/ui/base.css')} />
        <link rel="stylesheet" href={asset('assets/diagrams/diagram.css')} />
        <link rel="stylesheet" href={asset('page.css')} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src={asset('assets/backgrounds/backgrounds.js')} />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS_GUARD }} />
        <link rel="modulepreload" href={asset('assets/moments/moments.js')} />
        <link rel="modulepreload" href={asset('assets/moments/lib.js')} />
        <link rel="modulepreload" href={asset('assets/moments/giant-type-pass/moment.js')} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
