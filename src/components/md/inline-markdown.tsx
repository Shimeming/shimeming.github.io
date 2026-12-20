import Markdown from 'react-markdown';
import type { Components } from 'react-markdown';

// Inline markdown for the short texts inside a custom block (a timeline
// event's body, a gallery caption): no wrapping <p>, and inline code styled
// for blocks that sit outside the prose column's typography.
const components: Components = {
  p: ({ children }) => <>{children}</>,
  code: ({ children }) => (
    <code className='rounded bg-primary/[0.08] px-1 py-px font-mono text-[0.9em] text-foreground'>
      {children}
    </code>
  ),
  a: ({ href, children }) => (
    <a href={href} className='text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary'>
      {children}
    </a>
  ),
};

const InlineMarkdown = ({ children }: { children: string }) => (
  <Markdown components={components}>{children}</Markdown>
);

/** The plain text of inline markdown, for alt text and labels. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .trim();
}

export default InlineMarkdown;
