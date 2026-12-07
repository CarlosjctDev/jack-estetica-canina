# Jack — Estética canina a domicilio

Sitio web estático para **Jack Estética Canina**, orientado a captar citas por WhatsApp desde Barranquilla, Soledad y pueblos cercanos. Incluye identidad navideña, sección de Instagram, SEO local, política de privacidad y términos.

## Stack

- Astro 7 (output `static`)
- Tailwind CSS 4 con `@tailwindcss/vite`
- TypeScript 6
- Bun como gestor de dependencias
- Fuentes variables: Fraunces, Cormorant Garamond y Plus Jakarta Sans

## Requisitos

- Bun instalado.
- No necesitas Node global: los scripts usan el binario local de `node@22.23.4` declarado en `package.json`.

## Instalación y uso

```bash
bun install
bun run dev
```

Abre `http://localhost:4321`.

### Scripts

| Comando        | Descripción                                      |
| -------------- | ------------------------------------------------ |
| `bun run dev`  | Servidor de desarrollo en `localhost:4321`.      |
| `bun run build`| Genera el sitio estático en `dist/`.             |
| `bun run preview` | Sirve localmente el resultado de `dist/`.     |
| `bun run check` | Verifica tipos y archivos Astro.                 |

Antes de entregar, ejecuta:

```bash
bun run check
bun run build
```

## Configuración central

Toda la información editable vive en `src/data/site.ts`:

| Variable             | Uso                                                                 |
| -------------------- | ------------------------------------------------------------------- |
| `brandName`          | Nombre de marca mostrado en títulos, footer y mensajes.             |
| `siteUrl`            | Dominio público. Se usa en canonical, OG/Twitter, sitemap, robots y JSON-LD. |
| `proximamente`       | Se calcula en `src/data/site.ts`: es `true` mientras la fecha actual sea anterior a `disponibleDesde`. |
| `disponibleDesde`    | Fecha ISO de apertura, con offset de Bogotá. Alimenta el contador y el elemento `<time>`. |
| `disponibleDesdeLabel` | Texto visible de la fecha de apertura.                            |
| `aperturaEtiqueta`   | Badge llamativo de gran apertura y descuento de lanzamiento.        |
| `aperturaTitulo`     | Titular principal de la pantalla de apertura.                       |
| `aperturaDetalle`    | Copy del descuento de apertura.                                     |
| `whatsappNumber`     | Teléfono único de contacto. De aquí se derivan `whatsappDigits` y `whatsappUrl`. |
| `whatsappMessage`    | Texto preconstruido para la cita por WhatsApp.                      |
| `instagramUrl`       | Perfil de Instagram. De aquí se deriva `instagramLabel`.            |
| `instagramBioUrl`    | URL con UTM para pegar en la bio de Instagram.                      |
| `groupDiscountNote`  | Copy de tarifa preferencial para 2+ perros en la misma zona.        |
| `nearbyTownsNote`    | Copy para consultas desde pueblos cercanos.                         |

Estado actual:

- `siteUrl`: `https://jack.bcarestyle.com`
- `proximamente`: calculado automáticamente; `true` hasta el 01 de diciembre de 2026.
- `disponibleDesde`: `2026-12-01T00:00:00-05:00` (01 de diciembre de 2026, hora Bogotá).
- `whatsappNumber`: `+57 302 840 0101`
- `instagramUrl`: `https://www.instagram.com/jack.estetica.canina/`

Cuando cambies el dominio, el teléfono o el perfil de Instagram, edita solo `src/data/site.ts`. No hace falta tocar los componentes.

## Temporadas

El tema visual se elige solo en `src/data/season.ts`:

| Temporada   | Vigencia (hora Bogotá)                                      |
| ----------- | ----------------------------------------------------------- |
| `newYear`   | 26 de diciembre a 06 de enero.                              |
| `carnival`  | Sábado a martes anteriores al Miércoles de Ceniza (se calcula desde la Pascua, así que cambia cada año). |
| `dogDay`    | 26 de agosto.                                               |
| `friendship`| Tercer sábado de septiembre (se calcula cada año).           |
| `animalDay` | 04 de octubre.                                              |
| `halloween` | 24 de octubre a 02 de noviembre.                            |
| `velitas`   | 01 a 08 de diciembre.                                       |
| `christmas` | 09 a 25 de diciembre.                                       |
| `neutral`   | El resto del año; sin patrón de fondo y sin acento rojo.    |

`forcedSeason` está en `null` para usar la fecha automática. Pon `newYear`, `carnival`, `dogDay`, `friendship`, `animalDay`, `halloween`, `velitas`, `christmas` o `neutral` para previsualizar una temporada sin esperar a la fecha.

`resolveSeason()` devuelve el valor y `copyBySeason` define los textos (etiqueta, obsequio, cierre, etc.). `BaseLayout.astro` escribe el resultado en `html[data-season]` y en `theme-color`. Los colores y el patrón de fondo viven en `src/styles/global.css`: cada `html[data-season="…"]` sobreescribe los tokens de Tailwind (`--color-*`, `--snowflake`), por lo que las clases `bg-paper`, `text-holly`, etc. cambian solas. El adorno del footer se elige en `SeasonOrnament.astro`.

Como el sitio es estático, la temporada se calcula durante el build (igual que `proximamente`). Para ver el cambio publicado hay que ejecutar `bun run build` y redesplegar.

## Próximo lanzamiento

La pantalla de gran apertura se controla con `proximamente` en `src/data/site.ts`. Su valor se calcula automáticamente: es `true` mientras la fecha actual sea anterior a `disponibleDesde`.

Mientras esté en `true`, el sitio muestra en todas las páginas el badge de descuento, la fecha `disponibleDesdeLabel` y un contador en vivo hasta `disponibleDesde`. El contador usa la zona `-05:00` de Bogotá; cuando llega la fecha muestra `¡Ya estamos disponibles!`.

El cálculo ocurre durante el build. Como el sitio es estático, el 01 de diciembre de 2026 o después debes ejecutar `bun run build` y redesplegar para publicar la landing completa. No usa variables de entorno ni configuración adicional en Cloudflare.

Cuando está en `true`, la pantalla de apertura agrega `noindex,nofollow` y oculta el JSON-LD.

## Estructura

```text
src/
  components/
    Header.astro          Menú, logo y CTA de WhatsApp.
    Footer.astro          Contacto, enlaces legales y adorno de temporada.
    ChristmasTree.astro   Árbol SVG animado (temporada christmas).
    SeasonOrnament.astro  Diseño y emojis del adorno según temporada.
  data/
    site.ts               Fuente única de datos del sitio.
    season.ts             Temporada activa, fechas y textos por temporada.
  layouts/
    BaseLayout.astro      HTML base, meta SEO, OG/Twitter y JSON-LD.
  pages/
    index.astro           Landing principal.
    privacidad.astro      Política de privacidad.
    terminos.astro        Términos y condiciones.
    robots.txt.ts         Endpoint estático de robots.
    sitemap.xml.ts        Endpoint estático de sitemap.
  styles/
    global.css            Tokens por temporada, tipografías, fondos y animaciones.
public/
  logo.webp / logo.avif   Logo con borde circular y alpha.
  favicon.ico / favicon.png / apple-touch-icon.png
  og-image.png            Imagen 1200x630 para redes sociales.
```

## SEO y redes

- `BaseLayout.astro` genera canonical, `og:*`, `twitter:*` y JSON-LD opcional.
- `index.astro` incluye un esquema `PetGroomer` con teléfono, zona, dirección, imagen y `sameAs` de Instagram.
- `/sitemap.xml` y `/robots.txt` se generan automáticamente desde `siteUrl`.
- `public/og-image.png` debe regenerarse si cambia la marca o el dominio visible en la imagen.
- Los enlaces internos del header usan rutas absolutas (`/#servicios`, `/#zonas`, etc.) para funcionar también desde Privacidad y Términos.

## Despliegue

El resultado es 100% estático y queda en `dist/`.

- Build command: `bun run build`
- Publish directory: `dist`
- Compatible con Vercel, Netlify, Cloudflare Pages o cualquier hosting estático.

### Cloudflare Pages

El sitio es estático: **no necesita el adaptador `@astrojs/cloudflare`**. `wrangler.toml` declara `pages_build_output_dir = "./dist"` para que Wrangler no intente migrar el proyecto a Workers ni ejecute `astro add cloudflare`.

Si despliegas por CLI, usa un proyecto Pages ya creado:

```bash
bun run build
npx wrangler pages deploy dist --project-name jack-estetica-canina --branch main
```

Si el proyecto Pages no existe, créalo en el dashboard de Cloudflare o con `wrangler pages project create jack-estetica-canina --production-branch main --force`. No omitas `--force`: sin él, Wrangler puede cambiar el proyecto a Workers e instalar el adaptador.

No hay backend ni formularios: todas las acciones de contacto abren WhatsApp con el mensaje definido en `src/data/site.ts`.

## Notas de diseño

- Paleta verde suave por defecto (`paper`, `cream`, `mint`), bosque para secciones oscuras y dorado como acento; cada temporada sobreescribe esos tokens.
- Titulares en Fraunces; logotipo tipográfico `jack.` en Cormorant.
- Patrón de fondo por temporada (copos, velitas, corazones, huellas, confeti o ninguno) en capa única, sin difuminados de color.
- Adorno rotativo en el footer con animación suave y soporte para `prefers-reduced-motion`.
- Los textos legales son borradores operativos; revísalos con asesoría legal antes de producción si aplica.
