import { parseTimeline } from '@/lib/md-blocks';
import InlineMarkdown from './inline-markdown';
import TimelineView from './timeline-view';

/** A ```timeline fenced block (syntax in `src/lib/md-blocks.ts`). The event
 *  bodies are rendered here, on the server, so the client view doesn't ship a
 *  markdown parser. */
const TimelineBlock = ({ source }: { source: string }) => {
  const data = parseTimeline(source);
  const bodies = data.events.map((e, i) => <InlineMarkdown key={i}>{e.body}</InlineMarkdown>);
  return <TimelineView data={data} bodies={bodies} />;
};

export default TimelineBlock;
