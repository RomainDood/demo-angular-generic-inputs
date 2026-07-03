# Angular generic input prototype

This demo checks whether a subclass can read inherited signal inputs from a generic base class using `this.input1()` and `this.input2()` inside `computed()`.

## Angular version

- Angular 22.0.5 CLI
- Angular 22.x framework packages

## Constraints

- Standalone app
- CSS only
- No tests
- Minimal reproduction focused on the inheritance question

## What to observe

1. Open the app.
2. Inspect `src/app/app.ts`.
3. Confirm the subclass `ShowcaseComponent` extends a generic base and uses inherited signal inputs in a computed.
4. Run the app to see the rendered values and derived expression.

## Commands

```bash
pnpm install
pnpm start
pnpm build
```

## Source docs

- [Angular releases](https://angular.dev/reference/releases)
- [Angular npm packages](https://angular.dev/reference/configs/npm-packages)
- [Angular package on npm](https://www.npmjs.com/package/%40angular/core)

## StackBlitz

After publishing the repository, open:

https://stackblitz.com/github/<owner>/<repo>
