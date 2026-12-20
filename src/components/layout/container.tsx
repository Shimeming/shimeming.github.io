import { type ElementType, type ReactNode } from 'react';

const Container = ({
  as: Tag = 'div',
  className = '',
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) => {
  return (
    <Tag className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </Tag>
  );
};

/**
 * The default width of a detail page (a project or an article): its text,
 * title and spec table sit in this column, inset 5.5rem a side on wider
 * screens, while media (cover, game embeds, galleries, timelines) span the
 * whole Container. Timelines put their era labels on the same 5.5rem line.
 */
export const readingColumn = 'mx-auto w-full max-w-none md:max-w-[calc(100%-11rem)]';

export default Container;
