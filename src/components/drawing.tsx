import { shade } from "@/lib/shade"
import { cn } from "@/lib/utils"

const drawingTextByPath = import.meta.glob<string>("../art/*.txt", {
  query: "?raw",
  import: "default",
  eager: true,
})

interface DrawingProps {
  name: string
  label?: string
  className?: string
}

export function Drawing({ name, label, className }: DrawingProps) {
  const text = drawingTextByPath[`../art/${name}.txt`]?.trimEnd()
  if (!text) throw new Error(`No drawing named "${name}".`)
  const cols = Math.max(...text.split("\n").map((line) => line.length))
  const columnsStyle: React.CSSProperties & { "--cols": number } = {
    "--cols": cols,
  }
  return (
    <pre
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("drawing", className)}
      style={columnsStyle}
    >
      {shade(text).map((run) =>
        run.shade < 0 ? (
          run.text
        ) : (
          <i key={run.start} className={`s${run.shade}`}>
            {run.text}
          </i>
        )
      )}
    </pre>
  )
}
