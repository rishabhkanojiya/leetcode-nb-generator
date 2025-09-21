const fs = require("fs");
const cheerio = require("cheerio");

const BASE = "https://leetcode.com";
const html = fs.readFileSync("./input/leetcode.html", "utf-8");
const $ = cheerio.load(html);

function toCanonicalProblemUrl(href) {
  const m = href && href.match(/\/problems\/([^/?#]+)/);
  return m ? `${BASE}/problems/${m[1]}` : null;
}

function normalizeDifficulty(raw) {
  const t = (raw || "").trim();
  if (t === "Med." || t === "Medium") return "Medium";
  return t; // "Easy", "Hard", or whatever is present
}

const problems = [];

$("a.group").each((_, el) => {
  const $a = $(el);

  const title = $a.find(".ellipsis.line-clamp-1").text().trim() || null;

  const link = toCanonicalProblemUrl($a.attr("href") || "");

  // Difficulty: any <p> whose class contains "text-sd-"
  const diffEl = $a.find('p[class*="text-sd-"]').first();
  const difficulty = normalizeDifficulty(diffEl.text());

  // Frequency bars: find the first .flex container that has px-1 and contains .bg-brand-orange children
  const barsContainer = $a
    .find("div.flex")
    .filter((i, d) => {
      const $d = $(d);
      return $d.hasClass("px-1") && $d.find(".bg-brand-orange").length > 0;
    })
    .first();

  const bars = barsContainer.find(".bg-brand-orange");
  const bars_total = bars.length;
  const bars_filled = bars.filter(
    (i, b) => !$(b).hasClass("opacity-40")
  ).length;
  const percent = bars_total
    ? Math.round((bars_filled / bars_total) * 100)
    : null;

  problems.push({
    title,
    link,
    difficulty,
    frequency: {
      bars_filled,
      bars_total,
      percent,
    },
  });
});

fs.writeFileSync(
  "./output/problems.json",
  JSON.stringify(problems, null, 2),
  "utf-8"
);
console.log("✅ Extracted data saved to problems.json");
