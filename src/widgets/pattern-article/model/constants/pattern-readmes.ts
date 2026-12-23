/** README паттернов текстом: одна и та же документация видна на сайте и в репозитории */
export const PATTERN_READMES = import.meta.glob<string>('/src/patterns/*/README.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});
