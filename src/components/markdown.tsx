import 'highlight.js/styles/atom-one-dark.css';
import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import GalleryBlock from '@/components/md/gallery-block';
import TimelineBlock from '@/components/md/timeline-block';
import type { ReactNode } from 'react';
import type { Components } from 'react-markdown';

// Extract the plain text of a hast node tree (used for note: detection)
function nodeText(node: unknown): string {
  if (!node) return '';
  const n = node as { type?: string; value?: string; children?: unknown[] };
  if (n.type === 'text') return n.value ?? '';
  return (n.children ?? []).map(nodeText).join('');
}

// Custom blockquote component: if text starts with "note:" render a margin note.
const BlockquoteOverride: Components['blockquote'] = ({ node, children }) => {
  const raw = nodeText(node as unknown);
  if (/^\s*note:/i.test(raw)) {
    // Strip the leading "note:" token from all text for display
    const stripped = raw.replace(/^\s*note:\s*/i, '').trim();
    return (
      <aside className='not-prose my-4 border-l-2 border-accent pl-3 font-caveat text-accent lg:float-right lg:clear-right lg:-mr-44 lg:ml-6 lg:w-40 lg:border-l-2 lg:pl-3 lg:text-sm'>
        {stripped}
      </aside>
    );
  }
  return (
    <blockquote className='my-4 border-l-4 border-primary/30 pl-4 text-muted italic'>
      {children}
    </blockquote>
  );
};

// Embedded iframes (e.g. itch.io games): fill the column width and keep the
// aspect ratio given by the iframe's own width/height attributes.
const IframeOverride: Components['iframe'] = ({ node: _node, width, height, ...props }) => {
  const w = Number(width) || 16;
  const h = Number(height) || 9;
  return (
    <span className='not-prose my-6 block w-full' style={{ aspectRatio: `${w} / ${h}` }}>
      <iframe {...props} className='h-full w-full rounded-md border border-primary/20' />
    </span>
  );
};

// Fenced blocks whose language names a custom block (```timeline, ```gallery)
// render as that component; any other code block stays a highlighted <pre>.
const CUSTOM_BLOCKS: Record<string, (props: { source: string }) => ReactNode> = {
  timeline: TimelineBlock,
  gallery: GalleryBlock,
};

const PreOverride: Components['pre'] = ({ node, children, ...props }) => {
  const code = node?.children[0];
  if (code?.type === 'element' && code.tagName === 'code') {
    const classes = code.properties.className;
    const language = (Array.isArray(classes) ? classes : [])
      .map(String)
      .find((c) => c.startsWith('language-'))
      ?.slice('language-'.length);
    const Block = language ? CUSTOM_BLOCKS[language] : undefined;
    if (Block) return <Block source={nodeText(code)} />;
  }
  return <pre {...props}>{children}</pre>;
};

const MarkdownWrapper = ({
  content,
  className = '',
}: {
  content: string
  className?: string
}) => {
  return (
    <div className={`prose dark:prose-invert max-w-[68ch] ${className}`}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, [rehypeHighlight, { ignoreMissing: true }]]}
        components={{ blockquote: BlockquoteOverride, iframe: IframeOverride, pre: PreOverride }}
      >
        {content}
      </Markdown>
    </div>
  );
};

export default MarkdownWrapper;
