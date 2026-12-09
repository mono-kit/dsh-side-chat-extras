/**
 * Client half: bundle the browser plugin into the Harness closure-factory artifact.
 *
 * The Web runtime loads `lib/client.js`, a script that registers a lazy factory
 * with `window.__ModuleLoader__.load({ id, factory })`; `factory(require)`
 * resolves every external from the browser module table. The banner/footer
 * below reproduce that handoff around tsdown's CommonJS output.
 */
import { defineConfig } from 'tsdown';

const ID = '@local/dsh-side-chat-extras';

export default defineConfig({
  entry: { client: 'src/client/index.ts' },
  outDir: 'lib',
  format: ['cjs'],
  platform: 'browser',
  clean: false,
  dts: false,
  sourcemap: false,
  outExtensions: () => ({ js: '.js' }),
  deps: { neverBundle: [/^react(\/|$)/, /^react-dom(\/|$)/] },
  banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(ID)}, factory: (require) => { var module = { exports: {} }; var exports = module.exports;`,
  footer: 'return module.exports; } });',
});
