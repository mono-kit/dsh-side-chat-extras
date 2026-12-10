/** CSS Modules compiled into the browser bundle (see tsdown.css-modules.ts). */
declare module '*.module.css' {
  const classes: Readonly<Record<string, string>>
  export default classes
}
