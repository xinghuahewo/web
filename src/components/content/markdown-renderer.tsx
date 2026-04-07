import type { ReactNode } from 'react';

type MarkdownRendererProps = {
  content: ReactNode;
};

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return <div className="markdown-body">{content}</div>;
}
