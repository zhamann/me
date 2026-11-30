import { readFileSync } from "node:fs"

const files = [
  ...new Bun.Glob("{src,convex,test}/**/*.test.{ts,tsx,mjs}").scanSync(),
]
const withoutTests = files.filter(
  (file) => !/\b(?:test|it)\b\s*[.(]/.test(readFileSync(file, "utf8"))
)

if (files.length === 0 || withoutTests.length > 0) {
  console.error(["No tests in:", ...withoutTests].join("\n"))
  process.exit(1)
}
