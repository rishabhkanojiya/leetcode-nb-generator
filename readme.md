# 📚 LeetCode Problem Organizer

This project helps you **scrape** , **organize** , and **study** LeetCode problems in multiple formats.

It extracts problem data from HTML, renders a Markdown summary, and generates an interactive Jupyter notebook for practice.

---

## 🗂️ Project Structure

```
.
│   .gitignore
│   package-lock.json
│   package.json
│   requirements.txt
│
├───input
│       leetcode.html          # Raw HTML file downloaded from LeetCode
│
├───scraper
│       index.js               # Scraper: parse HTML → problems.json
│
├───render
│       index.js               # Renderer: problems.json → PROBLEMS.md
│
├───nbGenerator
│       main.py                # Notebook builder: problems.json → ipynb
│
├───output
│       problems.json          # Clean JSON data of problems
│       problems.main.json     # Alternative/extended JSON (manual edits)
│       PROBLEMS.md            # Markdown table view
│       leetcode_problems.ipynb# Study notebook (Markdown + Code cells)

```

---

## ⚙️ Setup

### 1. Clone repo

```
git clone <your-repo-url>
cd <your-repo>
```

### 2. Install dependencies

- **Node.js** (for scraper + renderer)

```
npm install
```

- **Python** (for notebook generator)

```
pip install -r requirements.txt
```

---

## 🚀 Usage

### 1. Scrape problems

Parse the raw LeetCode HTML and produce a structured JSON file:

```
node scraper/index.js
```

📄 Output → `output/problems.json`

---

### 2. Render Markdown

Generate a clean Markdown table with title links, difficulty badges, topics, and frequency:

```
node render/index.js
```

📄 Output → `output/PROBLEMS.md`

---

### 3. Generate Notebook

Build a Jupyter notebook where each problem has:

- Title (link to LeetCode)
- Difficulty badge (aligned left)
- Topics (aligned right, collapsible)
- Collapsible Notes section
- Empty code cell to implement your solution

```
python nbGenerator/main.py
```

📄 Output → `output/leetcode_problems.ipynb`

Open with Jupyter Lab / Notebook for interactive practice.

---

## ✨ Features

- **Scraper** → Converts messy HTML into structured JSON with title, link, difficulty, frequency, topics
- **Renderer** → Generates Markdown table for quick browsing / documentation
- **Notebook Generator** → Creates an elegant study notebook for hands-on coding practice

---

## 📌 Example

### Markdown (`PROBLEMS.md`)

| Title                                               | Difficulty | Topics          | Frequency     |
| --------------------------------------------------- | ---------- | --------------- | ------------- |
| [1. Two Sum](https://leetcode.com/problems/two-sum) | 🟢 Easy    | Array, Hash Map | ████████ 100% |

---

### Notebook (`leetcode_problems.ipynb`)

**Header cell:**

<div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
  <div style="display:flex; align-items:center; gap:12px;">
    <span style="
        display:inline-block;
        width:110px;
        font-weight:600;
        padding:2px 8px;
        border-radius:999px;
        background:#22c55e1A;
        color:#22c55e;
        border:1px solid #22c55e33;
        font-size:0.9rem;
        text-align:center;
        box-sizing:border-box;
    ">Easy</span>
    <h5 style="margin:0;">
      <a href="https://leetcode.com/problems/two-sum/description/" target="_blank" style="text-decoration:none; color:#ffffff;">1. Two Sum</a>
    </h5>
  </div>
  <div style="display:flex; flex-wrap:wrap; justify-content:flex-end;">
    <span style="
        display:inline-block;
        padding:2px 8px;
        margin:2px 4px;
        border-radius:999px;
        background:#f1f5f9;
        color:#334155;
        border:1px solid #e2e8f0;
        font-size:0.85rem;
        white-space:nowrap;
    ">Array</span><span style="
        display:inline-block;
        padding:2px 8px;
        margin:2px 4px;
        border-radius:999px;
        background:#f1f5f9;
        color:#334155;
        border:1px solid #e2e8f0;
        font-size:0.85rem;
        white-space:nowrap;
    ">Hash Map</span>
  </div>
</div>

<details>
  <summary><b>Notes</b></summary>

- </details>


**Collapsible Notes:**

```
<details>
  <summary><b>Notes</b></summary>

  -
</details>

```

**Code cell:**

```
# Write your solution here
```

---

## 📅 Roadmap

- [ ] Add automatic **Table of Contents** to notebook
- [ ] Enhance scraper for live fetching (without saving HTML manually)
- [ ] Add difficulty/topic filters in renderer
- [ ] Export to CSV for spreadsheet tracking

---

## 📄 License

MIT — free to use, modify, and share.
