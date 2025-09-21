// render.js
const fs = require("fs");

// Load data
const data = JSON.parse(
  fs.readFileSync("./output/problems.main.json", "utf-8")
);

// Helpers
const badge = (d) => {
  const map = {
    Easy: "🟢 Easy",
    "Med.": "🟡 Medium",
    Medium: "🟡 Medium",
    Hard: "🔴 Hard",
  };
  return map[d] || d || "";
};

const freqBar = (f) => {
  if (!f || !f.bars_total) return "";
  const filled = "█".repeat(f.bars_filled);
  const empty = "░".repeat(Math.max(0, f.bars_total - f.bars_filled));
  return `${filled}${empty} ${f.percent}%`;
};

// Render Topics nicely (comma-separated)
const renderTopics = (topics) => {
  if (!Array.isArray(topics) || topics.length === 0) return "";
  return topics.join(", ");
};

// Build rows
const rows = data.map((p) => {
  const topics = renderTopics(p.topics);
  return `| [${p.title}](${p.link}) | ${badge(
    p.difficulty
  )} | ${topics} | ${freqBar(p.frequency)} |`;
});

// Compose markdown
const out = [
  "# 📚 LeetCode Problem List",
  "",
  "Generated from `problems.json`.",
  "",
  "> Columns: **Title** (clickable), **Difficulty**, **Topics**, **Frequency** (bars from the site, 8 = max).",
  "",
  "| Title | Difficulty | Topics | Frequency |",
  "|------:|:-----------|:-------|:----------|",
  ...rows,
  "",
].join("\n");

// Write file
fs.writeFileSync("./output/PROBLEMS.md", out);
console.log("✅ Wrote PROBLEMS.md");
