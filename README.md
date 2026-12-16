# Bistro Verde

Sitio institucional multipágina para **Bistro Verde — Cocina de estación**, un restaurante conceptual ficticio ubicado en Tandil, Buenos Aires. Proyecto de portfolio diseñado y desarrollado por **ZENTRA — Digital Development**.

## Tecnologías

- Astro con salida estática.
- TypeScript en modo estricto.
- HTML semántico, CSS y JavaScript nativo.
- Sin frameworks de interfaz ni backend.

## Funcionalidades

- Páginas de Inicio, Nuestra historia, Carta, Experiencia y Contacto.
- Navegación responsive con menú móvil accesible.
- Carta organizada por categorías.
- Formulario de reserva de demostración validado en el navegador. No envía ni almacena datos y no confirma reservas reales.
- Metadatos básicos y sociales, iconos del sitio y página 404.

Todo el restaurante, su información de contacto, horarios, menú y precios son ficticios y se presentan únicamente con fines de portfolio.

## Estructura

```text
public/
  images/             Fotografías WebP del sitio
  logo/               Logotipos SVG
  favicon.svg         Isotipo de Bistro Verde
src/
  components/         Botones, tarjetas, header y footer
  data/               Datos de la carta
  layouts/            Layout compartido
  pages/              Rutas del sitio y página 404
  styles/             Tokens y estilos globales
```

## Requisitos

Node.js `>=22.23.4` (según `package.json` y `.node-version`) y npm.

## Desarrollo local

Desde la raíz del proyecto:

```sh
npm install
npm run dev
```

En Windows PowerShell también se pueden ejecutar los comandos mediante `npm.cmd`.

## Comprobaciones y compilación

```sh
npm exec -- tsc --noEmit
npm run build
npm run preview
```

Astro genera el sitio compilado en `dist/`. `preview` sirve localmente esa compilación.

## Cloudflare Pages

- Framework preset: Astro.
- Build command: `npm run build`.
- Build output directory: `dist`.
- Configurar Node.js `22.23.4` o superior para coincidir con los requisitos del proyecto.

El sitio usa salida estática y no necesita un adaptador de Cloudflare.

## Contenido y créditos

El crédito de diseño y desarrollo del proyecto corresponde a ZENTRA — Digital Development. Los recursos gráficos se encuentran en `public/`; revisar sus condiciones de uso antes de reutilizarlos fuera de este portfolio. No se declara una licencia de reutilización para la marca ni para el contenido del proyecto.
