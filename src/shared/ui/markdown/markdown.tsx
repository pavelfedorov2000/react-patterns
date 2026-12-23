import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

import type { TMarkdownProps } from './markdown.props';

import { getClassName } from '@shared/lib';

import 'highlight.js/styles/github.css';
import './markdown.scss';

export const Markdown = ({ children, components, className, ...props }: TMarkdownProps) => (
  <div {...props} className={getClassName({ block: 'markdown', className })}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={components}
    >
      {children}
    </ReactMarkdown>
  </div>
);
