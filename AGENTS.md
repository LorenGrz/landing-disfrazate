# Contexto del proyecto

Landing estática de portfolio para **Disfrazate** (repo aparte,
`LorenGrz/Disfrazate`): app para Halloween que "scrapea" tiendas de mentira,
linkea a MercadoLibre y disfraza al usuario con IA. Este repo **no tiene lógica
propia**: solo enlaza al repositorio y a la app, y muestra fotos y capturas.
Next.js 16 con `output: 'export'`, deploy automático a GitHub Pages en cada push
a `master` (https://lorengrz.github.io/landing-disfrazate/).

Repo hermano del mismo patrón (landing estática + app aparte): también hay
`landing-booklibre`, `landing-frauddetector`, `landing-humandetector`,
`landing-openruleta`, `landing-prioria`, `landing-serverlessscanner`,
`landing-studyquest`.

## Mapa

- `app/layout.tsx`: el `<head>` (metas, fuentes, CSS del kit en orden, tokens `:root`, scripts de
  entrada) y el `<body>`.
- `app/page.tsx`: toda la página (nav, siete secciones, footer). El comentario de arriba tiene el
  reparto de taste.
- `components/KitScripts.tsx`: carga los scripts del kit **después** de la hidratación de React.
- `components/Logo.tsx`: el wordmark de la app como un path SVG (Archivo 800, ancho 62, mayúsculas).
- `components/Icon.tsx`: el glifo `code` de Material Symbols del botón "Ver el código".
- `lib/site.ts`: `base`/`asset()` para el `basePath` y los links de afuera (app, repo, portfolio, mail).
- `public/assets/`: copia **sin tocar** de las partes del kit de taste que usa la página. El gate
  falla (`kit-edited`) si un archivo difiere del skill.
- `public/page.css`: el único CSS propio (lo que va dentro de un visual y el kit no trae).
- `public/`: fotos, capturas, `favicon.svg`, `share.jpg`.

## Diseño (taste-skill 2.5)

Rediseño hecho con el skill `design-taste-frontend` el 2026-12-15. Tipo **software**.

- Reparto: hero `split` (foto del astronauta + tarjeta con un dato), paleta propia de Disfrazate por
  `start.mjs brand` (fondo `#161615`, tinta `#f2f2f2`, acento `#de194b`, superficie `#262624`, muted
  `#a8a8a3`), tipografía `gabarito` (Gabarito + Figtree), radio `round`, nav `nav-centre`, footer
  `footer-dark`, cierre `close-type`, ritmo `space`, botones `arrow`, lit ground `sage`.
- Efecto: `gradient-mesh` detrás de la captura del catálogo (el único `[data-visual]`).
- Momento: `giant-type-pass` en `#fotos` (la foto del carpincho pasa por las letras al scrollear).
- Secciones: hero, `#catalogo` (2 pantallas: catálogo y buscador), `#fotos` (el carpincho),
  `#galeria` (choripán, gaucho y wifi caído), `#pasos` (diagrama de carriles), `#stack` (decisiones +
  íconos reales), footer.
- Cada sección mide una o dos pantallas (`--h`/`.g2`; `.g2m` solo en el teléfono: `#pasos` y
  `#stack`); no agregar contenido sin rehacer las alturas.
- Cada foto tiene una copia de 480 px (`*-480.jpg`) y cada captura una de 800 px (`*-800.jpg`) para
  el `srcset` del teléfono. Si cambia una foto, regenerar su copia
  (`magick x.jpg -resize 480x -strip -quality 78 x-480.jpg`).
- Sin pies de foto: lo que decían quedó en los `alt` y en los títulos.
- Las fotos de `public/` (`choripan`, `carpincho`, `astronauta`, `gaucho`, `wifi-caido`) son de
  Lorenzo, generadas con la app el 2026-10-30. Las capturas `app-home.png` y `app-catalogo.png` son
  de la app.

### Por qué los scripts del kit van después de la hidratación

El kit agrega clases, canvas y botones de pausa al DOM. Si corre antes de que React hidrate, React
encuentra nodos que no esperaba y vuelve a renderizar la página encima. `KitScripts` los carga en un
`useEffect`, en el orden del starter (`system.js`, `motion.js`, `layout.js`, `diagrams/mount.js`).

## Correr el gate de taste

Node 22 (el de CI). Los archivos de trabajo (`.taste-skill/`, `shots/`) no se commitean.

```bash
npm run build                                  # antes de CADA corrida: el gate mira out/
node <skill>/scripts/gate.mjs --start out/index.html --root out --kind software \
  --category "App de Halloween que te disfraza con IA" --primary "Abrir la app"   # una vez, arma el build
node <skill>/scripts/gate.mjs out/index.html --root out                            # hasta GATE: PASS
```

`<skill>` es la carpeta del skill (`~/.claude/skills/design-taste-frontend`). Los waivers van en
`.taste-skill/waivers.json` con su motivo. El gate pasó (2026-12-15, ronda 2) con dos, los dos por
el diagrama del kit en `#pasos`, que no se puede editar:

- `cut-text` en `dg-node--tile:nth-of-type(1)`: diagram.css dibuja el texto debajo del tile, fuera
  de su caja; se ve entero.
- `scroll-reveal` en `div.frame.frame--split > div.dg`: el diagrama está quieto (`data-dg-still`) y
  diagram.js pinta ese cuadro la primera vez que entra en pantalla.

## Última revisión

2026-12-15: rediseño con taste-skill (antes: Tailwind, Archivo, cinta animada).
2026-10-31: versión inicial.
