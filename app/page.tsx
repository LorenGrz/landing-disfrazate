/*
  type: software (page-type software, site-kind software)
  deal: hero split; palette Disfrazate's own colours through `start.mjs brand` (ground #161615, ink #f2f2f2,
        accent #de194b, surface #262624, muted #a8a8a3); pairing gabarito; radius round (a consumer app);
        nav nav-centre (nav-cards dealt, re-dealt: one product, not two to four); footer footer-dark;
        close close-type; rhythm space; buttons arrow; mark wordmark (the client's own logo);
        lit ground sage; grounds none; effect gradient-mesh in the one [data-visual] frame (#catalogo);
        scene none
  moments: none. The giant-type-pass statement (#fotos), the pipeline diagram, the scraper and the stack
           were removed on 2026-12-22 at Loren's request: the page tells only what the app does.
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

// Each step is what the visitor does or gets in the app (lib/catalog.ts, lib/scenes.ts, the Probador).
const STEPS = [
  {
    title: 'Elegís un disfraz',
    text: 'Del catálogo de 60 disfraces en 8 categorías, o desde la ficha de uno.',
  },
  {
    title: 'Te sacás una foto de frente',
    text: 'Con la cámara del celular o con una foto que ya tengas.',
  },
  {
    title: 'La app te devuelve 4 escenas',
    text: 'Elegidas entre 48, cada una en uno de 6 estilos de foto. Si una no te gusta, pedís otra.',
  },
];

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
              <a className="nav__link" href="#pasos">
                Pasos
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#galeria">
                Fotos
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#catalogo">
                Catálogo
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
                  Elegís un disfraz, te sacás una foto de frente y la app te devuelve cuatro escenas absurdas con tu
                  cara.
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

        <section className="section" id="pasos" aria-labelledby="pasos-h">
          <div className="wrap grid fill">
            <div className="span-5 pasos-col">
              <div className="section-head">
                <h2 id="pasos-h">Cómo te disfraza, en 3 pasos</h2>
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
            <img
              className="pasos-photo span-6 start-7"
              src={asset('carpincho.jpg')}
              srcSet={photoSrcSet('carpincho')}
              sizes="(max-width: 639px) 342px, 628px"
              alt="Lorenzo disfrazado de carpincho en el subte en hora pico"
              width={768}
              height={960}
              loading="lazy"
              data-source="client"
              data-subject="a photograph generated by the app"
            />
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

        <section className="section" id="catalogo" aria-labelledby="catalogo-h">
          <div className="wrap">
            <div className="grid grid--top head-row">
              <h2 id="catalogo-h" className="span-5">
                Catálogo de 60 disfraces en 8 categorías
              </h2>
              <div className="span-6 start-7 stack-4">
                <p className="t-lead">
                  Cada disfraz tiene su ficha y un link a una búsqueda real de MercadoLibre para comprarlo.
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
                    <a href="#pasos">Pasos</a>
                  </li>
                  <li>
                    <a href="#galeria">Fotos</a>
                  </li>
                  <li>
                    <a href="#catalogo">Catálogo</a>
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
