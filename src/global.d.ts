// Lets plain (non-module) stylesheets be imported for their side effects, e.g.
// `import '@/styles/globals.scss'` in app/layout.tsx. TypeScript 6+ checks side-effect imports
// by default (noUncheckedSideEffectImports), and Next.js only declares *.module.scss.
// CSS modules keep their stricter types from next-env.d.ts, since the more specific
// '*.module.scss' pattern wins over this one.
declare module '*.scss';
