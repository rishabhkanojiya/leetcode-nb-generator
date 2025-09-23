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

> 🟢 Easy — [1. Two Sum]()
>
> _(Topics: Array, Hash Map)_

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
