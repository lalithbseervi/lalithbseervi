import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import matter from "gray-matter"

const nowPath = join("content", "now", "index.md")
const historyDirectory = join("content", "now", "history")
const historyIndexPath = join(historyDirectory, "index.md")
const date = process.env.NOW_SNAPSHOT_DATE ?? new Date().toISOString().slice(0, 10)
const snapshotPath = join(historyDirectory, `${date}.md`)

if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  throw new Error(`NOW_SNAPSHOT_DATE must use YYYY-MM-DD format; received "${date}"`)
}

if (!existsSync(nowPath)) {
  throw new Error(`Current Now page not found at ${nowPath}`)
}

if (existsSync(snapshotPath)) {
  throw new Error(`Snapshot already exists at ${snapshotPath}; refusing to overwrite it`)
}

const source = matter(readFileSync(nowPath, "utf8"))
const titleDate = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
})
const snapshot = matter.stringify(source.content.trim(), {
  title: `${titleDate}`,
  description: `Snapshot of the Now page from ${titleDate}.`,
  date,
  type: "now-history",
})

mkdirSync(dirname(snapshotPath), { recursive: true })
writeFileSync(snapshotPath, `${snapshot.trim()}\n`)

const existingEntries = readdirSync(historyDirectory)
  .filter((name) => /^\d{4}-\d{2}-\d{2}\.md$/.test(name))
  .map((name) => name.slice(0, -3))
  .sort()
  .reverse()

const entries = existingEntries.map((entryDate) => {
  const entryPath = join(historyDirectory, `${entryDate}.md`)
  const entry = matter(readFileSync(entryPath, "utf8"))
  const summary =
    entry.data.summary ??
    entry.content
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line && !line.startsWith("#") && !line.startsWith("-")) ??
    "View the full snapshot"
  const label = new Date(`${entryDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
  return `- [${label}](/now/history/${entryDate}) — ${summary}`
})

const history = `---
title: Now History
---

A public timeline of what I have been working on, learning, and exploring.

${entries.join("\n")}
`
writeFileSync(historyIndexPath, history)

console.log(`Created ${snapshotPath}`)
console.log(`Updated ${historyIndexPath}`)
