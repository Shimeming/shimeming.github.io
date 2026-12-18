import 'highlight.js/styles/atom-one-dark.css';
import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import GalleryBlock from '@/components/md/gallery-block';
import GameEmbed from '@/components/md/game-embed';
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

// Embedded iframes (e.g. itch.io games) load only when the reader clicks Run,
// shown until then as the poster named by `data-poster`. The iframe's own
// width/height attributes set the aspect ratio; it fills the page width.
const IframeOverride: Components['iframe'] = ({ node: _node, width, height, ...props }) => {
  const {
    'data-poster': poster,
    'data-label': label,
    ...iframe
  } = props as typeof props & { 'data-poster'?: string; 'data-label'?: string };
  const w = Number(width) || 16;
  const h = Number(height) || 9;
  return <GameEmbed {...iframe} ratio={`${w} / ${h}`} poster={poster} label={label} />;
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

/**
 * Markdown body of a project or article. The text keeps a readable measure;
 * blocks marked `md-wide` (game embeds, galleries, timelines) break out to the
 * full width of this wrapper, which is a container for that reason.
 * `centered` puts the text column in the middle, `left` keeps it flush left.
 */
const MarkdownWrapper = ({
  content,
  className = '',
  align = 'left',
}: {
  content: string
  className?: string
  align?: 'left' | 'centered'
}) => {
  return (
    <div className={`@container md-body md-body-${align}`}>
      <div className={`prose dark:prose-invert max-w-[68ch] ${align === 'centered' ? 'mx-auto' : ''} ${className}`}>
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, [rehypeHighlight, { ignoreMissing: true }]]}
          components={{ blockquote: BlockquoteOverride, iframe: IframeOverride, pre: PreOverride }}
        >
          {content}
        </Markdown>
      </div>
    </div>
  );
};

export default MarkdownWrapper;
