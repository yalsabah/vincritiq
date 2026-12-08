// CARTO basemap tile URLs.
//
// Since 25 Sep 2026 CARTO no longer serves raster tiles without a key — a
// keyless request gets a 200 with an "API KEY REQUIRED" watermark tile instead
// of the map. The key is a `?key=` query param on every tile URL.
//
// It is a browser-side key by design (every tile request carries it), so it
// lives in a REACT_APP_ var and is baked into the bundle at build time. Lock it
// down with "website restrictions" in the CARTO dashboard
// (dashboard.basemaps.carto.com) — and note CARTO won't let one key list both
// localhost and public hosts, so dev and prod use separate keys.
const CARTO_KEY = (process.env.REACT_APP_CARTO_BASEMAPS_KEY || '').trim();

export const hasCartoKey = Boolean(CARTO_KEY);

export function cartoTileUrl(style) {
  const base = `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png`;
  return CARTO_KEY ? `${base}?key=${encodeURIComponent(CARTO_KEY)}` : base;
}
