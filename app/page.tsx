/*
  type: software (page-type software, site-kind software)
  deal: hero split; palette Disfrazate's own colours through `start.mjs brand` (ground #161615, ink #f2f2f2,
        accent #de194b, surface #262624, muted #a8a8a3); pairing gabarito; radius round (a consumer app);
        nav nav-centre (nav-cards dealt, re-dealt: one product, not two to four); footer footer-dark;
        close close-type; rhythm space; buttons arrow; mark wordmark (the client's own logo);
        lit ground sage; grounds none; effect gradient-mesh in the one [data-visual] frame (#catalogo);
        scene none
  moments: giant-type-pass in #fotos (the statement: the photograph passes through the words)
*/
import Icon from '@/components/Icon';
import Logo from '@/components/Logo';
import { APP, asset, EMAIL, PORTFOLIO, REPO } from '@/lib/site';

// Each photograph has a 480px copy (`-480.jpg`) for phones and small frames.
const PHOTOS = [
  { name: 'choripan', alt: 'Lorenzo disfrazado de choripán en un asado de domingo' },
  { name: 'gaucho', alt: 'Lorenzo disfrazado de gaucho en una escena de llanto de telenovela' },
  { name: 'wifi-caido', alt: 'Lorenzo disfrazado de wifi caído en el sillón del dentista' },
];

const photoSrcSet = (name: string): string => `${asset(`${name}-480.jpg`)} 480w, ${asset(`${name}.jpg`)} 768w`;
const shotSrcSet = (name: string): string => `${asset(`${name}-800.jpg`)} 800w, ${asset(`${name}.png`)} 1440w`;

const STEPS = [
  {
    title: 'Entrás con el código del evento',
    text: 'Un portón con cookie firmada evita que cualquiera gaste GPU.',
  },
  {
    title: 'Elegís un disfraz y te sacás una foto',
    text: 'La foto se achica en el navegador y se manda con tu consentimiento.',
  },
  {
    title: 'La app elige 4 escenas',
    text: 'Prioriza las escenas que menos salieron hasta ahora.',
  },
  {
    title: 'La GPU te disfraza',
    text: 'Cuatro generaciones en paralelo con FLUX.2 klein 4B. Si una escena no te gusta, pedís otra.',
  },
];

const DECISIONS = [
  {
    title: 'La GPU de la app, a demanda',
    text: 'El endpoint de SageMaker cobra por hora: se prende antes del evento y se apaga al terminar, con un runbook y una prueba de humo contra producción.',
  },
  {
    title: 'Fotos con consentimiento',
    text: 'Solo se guardan si aceptás los términos, van a un bucket privado y se borran a los 30 días del evento.',
  },
];

// The real marks come from `icons.mjs` (public/assets/icons); FLUX.2 has no published mark.
const STACK = [
  { name: 'Next.js 16', icon: 'nextjs', file: 'nextjs', cls: '' },
  { name: 'React 19', icon: 'react', file: 'react', cls: '' },
  { name: 'TypeScript', icon: 'typescript', file: 'typescript', cls: '' },
  { name: 'Tailwind CSS 4', icon: 'tailwindcss', file: 'tailwindcss', cls: 'ic-land' },
  { name: 'Supabase', icon: 'supabase', file: 'supabase', cls: '' },
  { name: 'AWS SageMaker', icon: 'aws', file: 'aws', cls: 'ic-land' },
  { name: 'FLUX.2 klein 4B', icon: '', file: '', cls: '' },
  { name: 'Amazon Bedrock (Nova Lite)', icon: 'aws', file: 'aws', cls: 'ic-land' },
  { name: 'Zod', icon: 'logos:zod', file: 'zod', cls: '' },
  { name: 'Vitest', icon: 'vitest', file: 'vitest', cls: '' },
  { name: 'Vercel', icon: 'vercel', file: 'vercel', cls: 'ic-ink' },
];

// The diagram card of #pasos (assets/diagrams, layout "lanes"): one photograph, one model, four scenes.
// One-word captions: on a phone a lane's tile is about 44px wide and a longer caption runs past it.
const PIPELINE = JSON.stringify({
  layout: 'lanes',
  curve: 'curve',
  alt: 'Tu foto entra a FLUX.2 klein 4B, que genera cuatro escenas en paralelo y devuelve cuatro fotos.',
  input: { label: 'Foto', icon: 'ui:camera' },
  core: { label: 'FLUX.2 klein 4B', icon: 'ui:cpu' },
  lanes: [
    { label: '1', icon: 'ui:image', done: true },
    { label: '2', icon: 'ui:image', done: true },
    { label: '3', icon: 'ui:image', done: true },
    { label: '4', icon: 'ui:image', done: true },
  ],
  output: { label: 'Fotos', icon: 'ui:images', done: true },
});

// Lucide's "cpu" glyph (icons.mjs ui:cpu) for FLUX.2, which has no published mark; it takes the ink.
const cpuGlyph = (
  <svg className="ic ic-svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2" />
    <rect width="16" height="16" x="4" y="4" rx="2" />
    <rect width="8" height="8" x="8" y="8" rx="1" />
  </svg>
);

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Saltar al contenido
          </a>
          <a className="nav__logo" href="#top" aria-label="Disfrazate, inicio">
            <Logo />
          </a>
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item">
              <a className="nav__link" href="#catalogo">
                Catálogo
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#galeria">
                Fotos
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#pasos">
                Pasos
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#stack">
                Stack
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={APP}>
              Abrir la app
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--split" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">App de Halloween que te disfraza con IA</h1>
                <p className="hero__lead">
                  Elegís un disfraz, te sacás una foto de frente y la app te devuelve cuatro escenas absurdas
                  con tu cara.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={APP}>
                    Abrir la app
                    {arrow}
                  </a>
                  <a className="btn btn--secondary" href={REPO}>
                    <Icon name="code" /> Ver el código
                  </a>
                </div>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src={asset('astronauta.jpg')}
                  srcSet={photoSrcSet('astronauta')}
                  sizes="(max-width: 639px) 342px, 628px"
                  alt="Lorenzo disfrazado de astronauta en Mar del Plata en enero"
                  width={768}
                  height={960}
                  style={{ '--ly-pos': '50% 40%' } as React.CSSProperties}
                  fetchPriority="high"
                  data-source="client"
                  data-subject="a photograph generated by the app"
                />
                <div className="ly-float">
                  <div className="ly-float__row">
                    <span>Escenas</span>
                    <span>6 estilos de foto</span>
                  </div>
                  <div className="ly-float__title">4 por foto, elegidas entre 48</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section g2" id="catalogo" aria-labelledby="catalogo-h">
          <div className="wrap">
            <div className="group">
              <div className="grid grid--top head-row">
                <h2 id="catalogo-h" className="span-5">
                  Catálogo de 60 disfraces en 8 categorías. <span className="muted">Más los que crean los usuarios.</span>
                </h2>
                <div className="span-6 start-7 stack-4">
                  <p className="t-lead">
                    Busca en todas las tiendas del planeta (de mentira) y avisa cosas como “84 tiendas revisadas”.
                    Cada disfraz lleva a una búsqueda real de MercadoLibre.
                  </p>
                  <p>
                    <a className="link" href={REPO}>
                      Ver el código
                    </a>
                  </p>
                </div>
              </div>
              <div
                className="frame frame--shot fill"
                data-visual=""
                data-fx="gradient-mesh"
                data-fx-seed="41"
                role="img"
                aria-label="El catálogo de Disfrazate: la grilla de disfraces con sus precios y las categorías"
              >
                <div className="stage stage--fade-b">
                  <div className="at-rise to-edge shot-slot">
                    <img
                      className="shot"
                      src={asset('app-catalogo.png')}
                      srcSet={shotSrcSet('app-catalogo')}
                      sizes="(max-width: 1023px) 100vw, 1050px"
                      alt=""
                      width={1440}
                      height={900}
                      data-source="client"
                      data-subject="the app's catalogue screen"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h3>El buscador de la app también crea disfraces</h3>
                <p className="t-lead">
                  Si buscás algo que no existe, Nova Lite traduce y modera el texto, la GPU genera la foto de
                  producto y el disfraz queda en Supabase para todos.
                </p>
                <p className="muted">
                  Otros avisos de la búsqueda: “ignorando Temu por razones legales”, “encontramos 14 vampiros en
                  Quilmes” y “Todo por $999.999 no contestó el teléfono”.
                </p>
              </div>
              <div
                className="frame frame--split frame--lit frame--fill span-6 start-7"
                role="img"
                aria-label="La home de Disfrazate con el buscador de disfraces"
              >
                <div className="stage stage--fade-br">
                  <div className="at-corner to-edge shot-slot shot-slot--corner">
                    <img
                      className="shot"
                      src={asset('app-home.png')}
                      srcSet={shotSrcSet('app-home')}
                      sizes="(max-width: 1023px) 100vw, 760px"
                      alt=""
                      width={1440}
                      height={900}
                      data-source="client"
                      data-subject="the app's home screen with the search box"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="fotos"
          data-moment="giant-type-pass"
          data-moment-opts={JSON.stringify({ image: asset('carpincho.jpg'), travel: 60 })}
          aria-labelledby="fotos-h"
        >
          <div className="wrap">
            <h2 id="fotos-h" className="mo-gt__type">
              Una foto,
              <br />
              cualquier
              <br />
              disfraz
            </h2>
            <div className="mo-gt__row">
              <p className="t-lead">
                El carpincho en el subte en hora pico y las fotos de abajo salieron de la app con una sola foto de
                frente.
              </p>
              <a className="link" href="#galeria">
                Ver las fotos
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="galeria" aria-labelledby="galeria-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="galeria-h">
                Fotos que salieron de la app. <span className="muted">Choripán, gaucho y wifi caído.</span>
              </h2>
            </div>
            <div className="grid gallery">
              {PHOTOS.map((p) => (
                <img
                  key={p.name}
                  className="span-4"
                  src={asset(`${p.name}.jpg`)}
                  srcSet={photoSrcSet(p.name)}
                  sizes="(max-width: 639px) 342px, 410px"
                  alt={p.alt}
                  width={768}
                  height={960}
                  data-source="client"
                  data-subject="a photograph generated by the app"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section g2m" id="pasos" aria-labelledby="pasos-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="pasos-h">Cómo te disfraza, en 4 pasos</h2>
              </div>
              <ol className="steps">
                {STEPS.map((s, i) => (
                  <li key={s.title}>
                    <h3>
                      <span className="step-num" aria-hidden="true">
                        {i + 1}
                      </span>
                      {s.title}
                    </h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="frame frame--split span-6 start-7">
              <div className="dg" data-diagram={PIPELINE} data-dg-still="" />
            </div>
          </div>
        </section>

        <section className="section g2m" id="stack" aria-labelledby="stack-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-col">
              <div className="section-head">
                <h2 id="stack-h">
                  Stack y decisiones de la app. <span className="muted">Next.js en Vercel, Supabase y AWS.</span>
                </h2>
              </div>
              <div className="faq">
                {DECISIONS.map((d) => (
                  <div key={d.title} className="faq__item">
                    <h3>{d.title}</h3>
                    <p>{d.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="frame tools-frame span-6 start-7"
              role="img"
              aria-label={`Herramientas del proyecto: ${STACK.map((t) => t.name).join(', ')}`}
            >
              <ul className="tools">
                {STACK.map((t) => (
                  <li key={t.name} className="tools__item">
                    {t.file ? (
                      <span className="ic-tile ic-tile--56">
                        <img
                          className={`ic ${t.cls}`.trim()}
                          data-icon={t.icon}
                          src={asset(`assets/icons/${t.file}.svg`)}
                          alt=""
                          width={40}
                          height={40}
                        />
                      </span>
                    ) : (
                      <span className="ic-tile ic-tile--56 ic-tile--accent">{cpuGlyph}</span>
                    )}
                    <span className="t-label">{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Abrí la app y buscá tu disfraz</h2>
              <p className="t-small muted">El catálogo y el buscador andan siempre; la foto con IA, en los eventos.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href={APP}>
              Abrir la app
              {arrow}
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top" aria-label="Disfrazate, inicio">
                  <Logo />
                </a>
                <p className="footer__lede">Proyecto de portfolio de Lorenzo Graizzaro.</p>
              </div>
              <div className="span-4 footer__col">
                <h3>Página</h3>
                <ul>
                  <li>
                    <a href="#catalogo">Catálogo</a>
                  </li>
                  <li>
                    <a href="#galeria">Fotos</a>
                  </li>
                  <li>
                    <a href="#pasos">Pasos</a>
                  </li>
                  <li>
                    <a href="#stack">Stack</a>
                  </li>
                </ul>
              </div>
              <div className="span-4 footer__col">
                <h3>Enlaces</h3>
                <ul>
                  <li>
                    <a href={REPO}>Repositorio</a>
                  </li>
                  <li>
                    <a href={PORTFOLIO}>Portfolio</a>
                  </li>
                  <li>
                    <a href={`mailto:${EMAIL}`}>Escribime</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 Lorenzo Graizzaro</span>
              <div className="socials" />
              <span className="credits">Los nombres y logos de productos son marcas de sus dueños.</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
