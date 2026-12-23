import { REG_EXP_PATTERNS as SHARED_REG_EXP_PATTERNS } from '@pavelfedorov/react-shared/constants';

export const REG_EXP_PATTERNS = {
  ...SHARED_REG_EXP_PATTERNS,
  /** Ссылка из README паттерна на соседний паттерн: "../slots/README.md" → "slots" */
  patternReadmeLink: /^\.\.\/([\w-]+)\/README\.md$/,
  /** Путь файла внутри паттерна: "/src/patterns/slots/ui/x.tsx" → "slots", "ui/x.tsx" */
  patternFilePath: /^\/src\/patterns\/([\w-]+)\/(.+)$/,
} as const;
