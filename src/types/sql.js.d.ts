declare module 'sql.js';
declare module '*.wasm?url' {
  const url: string;
  export default url;
}
