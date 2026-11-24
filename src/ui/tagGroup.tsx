export default function TagGroup({ important, tags }: { important: Array<string>, tags: Array<string> }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {important.map((t, index) => (
        <span key={`important-${index}`} className="rounded bg-accent px-2 py-1 text-xs leading-4 text-background">
          {t}
        </span>
      ))}
      {tags.map((t, index) => (
        <span key={`tag-${index}`} className="rounded bg-hover px-2 py-1 text-xs leading-4 text-foreground">
          {t}
        </span>
      ))}
    </div>
  );
}
