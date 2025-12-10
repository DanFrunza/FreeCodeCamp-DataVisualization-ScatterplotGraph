## Scatterplot Graph — FreeCodeCamp Data Visualization (Project #2)

This is my second project for the FreeCodeCamp Data Visualization certification. My goal with these projects is to learn D3 and see how it integrates within a React app.

## What the app does

A scatterplot chart showing cyclists’ climb times on Alpe d'Huez (FCC dataset), featuring:

- X axis: year (`Year`)
- Y axis: time in minutes:seconds (`Seconds`)
- Point colors indicate doping allegations:
  - Red: allegations present
  - Green: no allegations
- Hover tooltip with details: name, nationality, year, time, and doping text if present
- A legend explaining the colors

## Implementation overview — `src/components/ScatterplotGraph.jsx`

The React component uses `useRef` and `useEffect` to initialize the D3 chart after mount:

1. Fetch the FCC dataset: `https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/cyclist-data.json`
2. Set SVG dimensions: width 1000, height 500, `padding` 60
3. Scales:
	- `xScale` is linear over min/max `Year`
	- `yScale` is a time-like mapping using `Seconds` (from bottom to top)
4. Axes:
	- `xAxis` at the bottom, formatted as integer years
	- `yAxis` on the left, formatted as `MM:SS`
5. Points (`circle`):
	- `cx` from `Year`, `cy` from `Seconds`
	- `r = 5`
	- `fill` red if `Doping` has content, else green
	- FCC-required attributes: `data-xvalue` (year) and `data-yvalue` (time as Date)
	- `mouseover`/`mouseout` events for tooltip interactions
6. Tooltip (`#tooltip`):
	- shows on hover, positioned near the cursor, includes `data-year`
7. Legend (`#legend`):
	- two entries (red/green) with explanatory texts

Base styling is in `src/components/ScatterplotGraph.css` (container, tooltip, colors, etc.).

## Tech stack

- React (Vite)
- D3 v7
- FCC test bundle included in `index.html` (for user story verification)

## Run locally

In the project directory:

```bash
npm install
npm run dev
```

The app runs with Vite on a local port (shown in the terminal). Open the URL in your browser and use the FCC test suite via the button in the top-right.

Production build:

```bash
npm run build
```

Optional: deploy to GitHub Pages (via `gh-pages`):

```bash
npm run deploy
```

## Notes

- These projects help me get comfortable with D3 and integrating it into React.
- The code is kept focused on FCC requirements (tooltip, axes, legend, `data-*` attributes).

## References

- FreeCodeCamp — Data Visualization: Scatterplot Graph project
- Dataset: FCC ProjectReferenceData — cyclist-data.json

## Demo

[https://danfrunza.me/FreeCodeCamp-DataVisualization-ScatterplotGraph/](https://danfrunza.me/FreeCodeCamp-DataVisualization-ScatterplotGraph/)
