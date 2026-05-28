# Lumi Deskpet

Lumi Deskpet is a tiny open-source Electron desktop pet. It floats above your workspace, reacts to clicks, changes moods, and keeps the first version intentionally hackable.

## Features

- Transparent, frameless, always-on-top desktop window
- Drag anywhere on the pet body to move it
- Click reactions with idle, happy, sleepy, curious, and focused moods
- Tray menu with reset and quit actions
- React + TypeScript renderer
- Electron Builder packaging targets for macOS, Windows, and Linux
- CI for install, lint, test, typecheck, and build

## Quick Start

Use Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev        # Start Vite and Electron
npm run lint       # Run ESLint
npm run test       # Run unit tests
npm run typecheck  # Check renderer and Electron TypeScript
npm run build      # Build renderer and Electron main/preload code
npm run dist       # Build distributable installers
```

## Project Structure

```text
src/
  main/       Electron main process
  preload/    Safe bridge between Electron and the renderer
  renderer/   React desktop pet UI
  shared/     Shared pet state and behavior
```

## Roadmap

- Skin packs and local themes
- Idle animations and simple sprite support
- Optional speech bubbles from local scripts or AI providers
- Auto-start setting
- Plugin hooks for community behaviors

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before starting a larger change.

## License

MIT
