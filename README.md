# Grid Painter
**Live Link** [https://grid-painter-jh.netlify.app/](https://grid-painter-jh.netlify.app/)

A 16×16 pixel-art drawing and gallery web application where you can sketch pixel art, save creations to a local gallery, and reopen them for editing. Built with **React**, **TypeScript**, **React Router**, and **Vite**.

## Features

- **16×16 Interactive Canvas:** Paint and erase on a 16×16 grid (`GRID_SIZE = 16` in `src/pixels.ts`) with click, mouse-drag, touch-drag (`releasePointerCapture`), and keyboard support.
- **Toolbar & Color Palette:** Switch between **Draw** and **Erase** tools, clear the board with **Reset**, and choose from 8 preset color swatches (selecting a color automatically activates the Draw tool).
- **Persistent Gallery:** Save up to 32 images (`MAX_IMAGES`) in `localStorage` via `src/storage.ts` (`loadImages`, `saveImages` under `grid-painter:gallery:v1`), view thumbnail previews (`Preview`), reopen any saved artwork in the editor to update it, or delete entries.
- **Client-Side Routing & SPA Support:** Navigate between the editor (`/`) and gallery (`/gallery`) with React Router (`BrowserRouter`), backed by `public/_redirects` for static SPA hosting.

## Project Structure

```text
grid-painter/
├── index.html                  # HTML entry point
├── package.json                # Project metadata, dependencies & scripts
├── vite.config.ts              # Vite configuration with React plugin
├── public/
│   └── _redirects              # SPA fallback rule for static hosts
└── src/
    ├── main.tsx                # React root & BrowserRouter setup
    ├── App.tsx                 # Navigation bar & route definitions
    ├── index.css               # Design tokens, base styles, editor & gallery layout
    ├── pixels.ts               # GRID_SIZE constant, Pixel/Tool types & createBlankPixels
    ├── storage.ts              # localStorage persistence (MAX_IMAGES, loadImages, saveImages)
    ├── components/
    │   ├── Board.tsx           # Interactive 16×16 pixel grid canvas
    │   ├── Preview.tsx         # Read-only pixel art thumbnail for the gallery
    │   └── Toolbar.tsx         # Draw, Erase, Reset controls & color swatches
    └── pages/
        ├── EditorPage.tsx      # Canvas state, painting logic & save/update flow
        └── GalleryPage.tsx     # Saved artwork grid with edit & delete actions
```

## Local Development & Deployment

1. Clone the repository:
   ```bash
   git clone https://github.com/johannes-hernehult/grid-painter.git
   cd grid-painter
   ```
2. Install dependencies and start the Vite development server:
   ```bash
   npm install
   npm run dev
   ```
3. Useful scripts:
   ```bash
   npm run lint      # Run oxlint checks
   npm run build     # Build production bundle into dist/
   npm run preview   # Preview the production build locally
   ```
4. Deploy the built `dist/` directory to any static host supporting SPA redirects (such as Netlify or Cloudflare Pages, using `public/_redirects`).
