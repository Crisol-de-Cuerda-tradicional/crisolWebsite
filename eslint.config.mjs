import { registerHooks } from 'node:module';

// typescript-eslint and its helpers still import the TypeScript 6 compiler API.
// This hook runs only when ESLint loads this config. `tsc` and `next build`
// keep using TypeScript 7.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'typescript' || specifier.startsWith('typescript/')) {
      return nextResolve(specifier.replace(/^typescript(?=\/|$)/, '@typescript/typescript6'), context);
    }
    return nextResolve(specifier, context);
  },
});

const { default: nextCoreWebVitals } = await import('eslint-config-next/core-web-vitals');
const { default: nextTypescript } = await import('eslint-config-next/typescript');

const eslintConfig = [...nextCoreWebVitals, ...nextTypescript];

export default eslintConfig;
