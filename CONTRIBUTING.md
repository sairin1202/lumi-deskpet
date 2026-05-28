# Contributing

Thanks for helping make Lumi Deskpet better.

## Development

1. Fork and clone the repository.
2. Install dependencies with `npm install`.
3. Start the app with `npm run dev`.
4. Run checks before opening a pull request:

```bash
npm run lint
npm run test
npm run typecheck
npm run build
```

## Pull Requests

- Keep changes focused.
- Include screenshots or short recordings for visual changes.
- Add or update tests for shared behavior.
- Mention any platform-specific behavior you tested.

## Code Style

Use TypeScript, keep Electron APIs in the main/preload layer, and keep renderer code free of direct Node access.
