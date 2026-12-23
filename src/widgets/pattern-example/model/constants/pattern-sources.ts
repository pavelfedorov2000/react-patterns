/** Исходники паттернов текстом. index.ts не показываем: там только реэкспорты */
export const PATTERN_SOURCES = import.meta.glob<string>(
  ['/src/patterns/**/*.{ts,tsx}', '!/src/patterns/**/index.ts'],
  { query: '?raw', import: 'default', eager: true },
);
