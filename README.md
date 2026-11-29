# Artroom

A hand-drawn UI kit for consumer apps, released as a series of art-medium editions.
Components are built once; each edition (Ink, Watercolor, Linocut, Paper collage...) swaps only the medium:
colors, textures, hand-drawn artwork, heading type and motion.

**Status:** early. Edition 1 (Ink) is in progress. Live Storybook: _coming soon_.

## Packages

| Package | What it is |
| --- | --- |
| `@artroom/tokens` | Design tokens (W3C format) built to CSS variables and JSON |
| `@artroom/react` | React components |

## Run it locally

```bash
npm install
npm run storybook     # opens http://localhost:6006
```

Other scripts: `npm run build` (tokens + components), `npm run build-storybook`, `npm run typecheck`.

## How it's organized

```
packages/
  tokens/src/
    primitives/   raw values: colors, spacing, radius, motion
    semantic/     meaning: light.json, dark.json
    editions/ink/ the medium: stroke, wobble, fonts, ink shadow
  react/src/components/
docs/             Storybook pages
```

A new edition = a new folder in `packages/tokens/src/editions/` plus its artwork. No component code changes.

## License

MIT
