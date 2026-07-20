<p align="center">
  <img src="public/logo.svg" alt="Gamepad Bench logo" width="120" height="120" />
</p>

<h1 align="center">Gamepad Bench</h1>

<p align="center">
  A live, in-browser diagnostic for gamepads and controllers, built on the
  <a href="https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API">Gamepad API</a>.
</p>

<p align="center">
  <a href="https://gamepad-bench.qal.vn"><strong>Try it live →</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/qal1215/gamepad-bench">GitHub</a>
</p>

## What it does

Plug in a controller (Xbox, PlayStation, or anything the browser recognizes
under the standard mapping) and press any button to wake it up. Gamepad
Bench then shows, in real time:

- **Buttons** — a grid of every digital/analog button, filling as its value
  increases.
- **Triggers** — the analog LT/RT axes as dedicated 0–1 bars.
- **Analog sticks** — left/right sticks rendered as a dot inside a circular
  pad, plus any leftover axes as linear bars.

It supports multiple gamepads connected at once, each shown as its own card
with its device ID and reported mapping.

## Getting started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000), then connect a
controller and press a button — browsers only report a gamepad once it
receives input.

Other scripts:

```bash
npm test        # run the test suite
npm run build   # production build to ./build
```

## How it works

All the polling logic lives in [`src/useGamepads.js`](src/useGamepads.js), a
hook that reads `navigator.getGamepads()` on every animation frame and
returns plain, serializable snapshots of connected gamepads (sorted by
index). [`src/gamepad-tester.jsx`](src/gamepad-tester.jsx) renders those
snapshots into the button grid, trigger bars, and stick pads.

## License

MIT — see [LICENSE](LICENSE).
