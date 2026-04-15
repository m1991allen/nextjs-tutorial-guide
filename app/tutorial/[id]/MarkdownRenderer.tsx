'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// react-markdown 需要在 Client Component 中使用
export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {content}
    </ReactMarkdown>
  );
}
