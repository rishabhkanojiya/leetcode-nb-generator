import json
import os
import nbformat as nbf
from pathlib import Path

# ===== Config =====
INPUT_JSON = os.path.join(".", "output", "problems.main.json")
OUTPUT_IPYNB = os.path.join(".", "output", "leetcode_problems.ipynb")
DIFF_WIDTH = "110px"  # fixed width to align all titles


# ===== Helpers =====
def difficulty_badge_html(d):
    color = {
        "Easy": "#22c55e",
        "Medium": "#eab308",
        "Med.": "#eab308",
        "Hard": "#ef4444",
    }.get(d, "#64748b")
    label = {"Med.": "Medium"}.get(d, d or "")
    return f"""<span style="
        display:inline-block;
        width:{DIFF_WIDTH};
        font-weight:600;
        padding:2px 8px;
        border-radius:999px;
        background:{color}1A;
        color:{color};
        border:1px solid {color}33;
        font-size:0.9rem;
        text-align:center;
        box-sizing:border-box;
    ">{label}</span>"""


def topic_chip(t):
    return f"""<span style="
        display:inline-block;
        padding:2px 8px;
        margin:2px 4px;
        border-radius:999px;
        background:#f1f5f9;
        color:#334155;
        border:1px solid #e2e8f0;
        font-size:0.85rem;
        white-space:nowrap;
    ">{t}</span>"""


def make_markdown_cell(p):
    title = p.get("title", "").strip()
    link = (p.get("link", "").rstrip("/")) + "/description/"
    diff = p.get("difficulty")
    topics = p.get("topics", [])

    diff_html = difficulty_badge_html(diff) if diff else ""
    topics_html = "".join(topic_chip(t) for t in topics)

    # Layout row: difficulty + title (left), topics (right)
    header = f"""
<div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
  <div style="display:flex; align-items:center; gap:12px;">
    {diff_html}
    <h5 style="margin:0;">
      <a href="{link}" target="_blank" style="text-decoration:none; color:#ffffff;">{title}</a>
    </h5>
  </div>
  <div style="display:flex; flex-wrap:wrap; justify-content:flex-end;">
    {topics_html}
  </div>
</div>
""".strip()

    # Collapsible Notes
    body = """
<details>
  <summary><b>Notes</b></summary>

  - 
</details>
""".strip()

    md = header + "\n\n" + body
    return nbf.v4.new_markdown_cell(md)


def make_code_cell():
    return nbf.v4.new_code_cell("# Write your solution here\n")


# ===== Main =====
def main():
    problems = json.loads(Path(INPUT_JSON).read_text(encoding="utf-8"))

    nb = nbf.v4.new_notebook()
    nb.metadata.update(
        {
            "kernelspec": {"name": "python3", "display_name": "Python 3"},
            "language_info": {"name": "python", "pygments_lexer": "ipython3"},
        }
    )

    cells = []
    for p in problems:
        cells.append(make_markdown_cell(p))
        cells.append(make_code_cell())

    nb.cells = cells
    nbf.write(nb, OUTPUT_IPYNB)
    print(f"✅ Wrote {OUTPUT_IPYNB} with {len(cells)} cells.")


if __name__ == "__main__":
    main()
