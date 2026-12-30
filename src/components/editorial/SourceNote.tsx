import { sourceRecords } from "@/content/sources/source-records";
import { cn } from "@/lib/utils/cn";

/** Public source references. Internal notes are never rendered. */
export function SourceNote({
  sourceIds,
  className,
}: {
  sourceIds: string[];
  className?: string;
}) {
  const sources = sourceRecords.filter(({ id }) => sourceIds.includes(id));
  if (sources.length === 0) return null;

  return (
    <ul className={cn("type-caption text-brand-muted-green mt-3", className)}>
      {sources.map(({ id, title, publisher, url }) => (
        <li key={id}>
          Source:{" "}
          {url ? (
            <a href={url} className="underline underline-offset-4">
              {title}
            </a>
          ) : (
            title
          )}
          , {publisher}
        </li>
      ))}
    </ul>
  );
}
