# Experiment 01: Custom EventEmitter, DOM-like Events & Event Loop Visualization

## Aim
Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Files
- `customEmitter.js` — `CustomEventEmitter` subclass with `greet()` / `exit()` methods, `on()`, `once()`, `off()`, and `--interactive` CLI mode.
- `domSimulation.js` — `DOMEvent` and `DOMElement` backed by `events.EventEmitter`, supporting capture, target, bubble, `{ once: true }`, `removeEventListener()`, `stopPropagation()`, `stopImmediatePropagation()`, and `preventDefault()`.
- `eventLoopVisualizer.js` — Live high-resolution timeline (`process.hrtime.bigint()`) comparing top-level and I/O Poll-phase scheduling (`setTimeout(0)`, `setImmediate()`, `process.nextTick()`, and `Promise` microtasks).
- `index.js` — Runs all three parts sequentially.

## Steps to Run
```powershell
cd Experiment-01-Event-Loop
node index.js

# Or run individually:
npm run emitter
npm run emitter:interactive
npm run dom
npm run event-loop
```

## Result
- Custom `EventEmitter` emits `"greet"` repeatedly and `"exit"` once while guarding post-exit calls.
- DOM-like tree (`document -> div#app -> form#login-form -> button#submit-btn`) dispatches events through capture, target, and bubble phases using Node's `events` module.
- Event loop visualizer confirms synchronous code runs first, `process.nextTick()` drains before `Promise` microtasks, top-level `setTimeout(0)` vs `setImmediate()` is non-deterministic, and inside `fs.readFile()` (Poll phase) `setImmediate()` always runs before `setTimeout(0)`.
- Output evidence: [`../output/Experiment-01.png`](../output/Experiment-01.png).
