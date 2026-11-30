import { cn } from "@/lib/utils";

interface SplitTextProps {
  before: string;
  emphasis?: string;
  after?: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2";
}

export function SplitText({
  before,
  emphasis,
  after,
  className,
  as = "h1",
}: SplitTextProps) {
  const wordsBefore = before.trim().split(/\s+/).filter(Boolean);
  const wordsAfter = after ? after.trim().split(/\s+/).filter(Boolean) : [];

  const tokens: Array<{ text: string; isEmphasis: boolean }> = [
    ...wordsBefore.map((text) => ({ text, isEmphasis: false })),
    ...(emphasis ? [{ text: emphasis, isEmphasis: true }] : []),
    ...wordsAfter.map((text) => ({ text, isEmphasis: false })),
  ];

  const Tag = as;

  return (
    <Tag className={cn("font-display", className)}>
      {tokens.map((token, idx) => (
        <span
          key={`${token.text}-${idx}`}
          className="inline-block align-bottom pb-1 mr-[0.26em] last:mr-0"
        >
          <span
            className={cn(
              "inline-block",
              token.isEmphasis && "italic brand-gradient-text pr-[0.06em]"
            )}
          >
            {token.text}
          </span>
        </span>
      ))}
    </Tag>
  );
}
