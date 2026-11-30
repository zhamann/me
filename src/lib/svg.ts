export function silhouetteInCurrentColor(source: string) {
  return {
    viewBox: source.match(/viewBox="([^"]+)"/)?.[1],
    body: source
      .replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, "")
      .replace(/<(title|style)>[\s\S]*?<\/\1>/g, "")
      .replace(/\s(?:class|fill)="[^"]*"/g, "")
      .trim(),
  }
}
