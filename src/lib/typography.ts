export function splitOutHyphenatedWords(text: string) {
  return text.split(/(\S+-\S+)/)
}
