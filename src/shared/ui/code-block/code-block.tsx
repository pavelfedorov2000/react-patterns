import { Markdown } from '../markdown';
import type { TCodeBlockProps } from './code-block.props';

/** Подсветку даёт тот же Markdown, поэтому код в README и в файлах выглядит одинаково */
export const CodeBlock = ({ code, language, className }: TCodeBlockProps) => (
  <Markdown className={className}>{`~~~${language}\n${code.trimEnd()}\n~~~`}</Markdown>
);
