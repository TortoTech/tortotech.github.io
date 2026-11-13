---
title: Focus Mode Guide
description: In-depth guide to Torto's Focus Mode — paragraph-by-paragraph flow, centered reading anchor, sentence splitting, context-bound AI companion, folded footnotes, and all-keyboard immersion.
---

Focus Mode is the **flagship close-reading experience** of Torto Reader. Rather than dividing digital books into arbitrary page boxes, Focus Mode parses content into natural reading units (paragraphs, lists, quotes, code blocks, tables, images and captions), anchoring the active paragraph to a steady, comfortable reading line.

Peripheral distractions (sidebars, menus) are tucked away by default. Highlights, notes, footnotes, and AI discussions stay directly attached to the active reading passage.

---

## Entering & Toggling Focus Mode

- **Reader Menu**: Click the menu in the top-right corner and select "Focus Mode". Click "Classic Mode" to switch to single-column, two-column, or continuous scroll layout. Desktop also lets you switch between **Dim Surroundings** and **Background Highlight** focus styles.
- **Global Preferences**: Go to **Settings → Reading → Reading Mode** and choose "Focus". This sets Focus Mode as the default for all opened books.
- **Shortcut**: Press `Ctrl + ,` anytime to open the settings panel.

:::tip[Text & Scanned PDF Ebooks]
Focus Mode requires reflowable text. **Text-based PDFs** can reflow locally without OCR by stripping running headers, footers, and hyphenation automatically; for **scanned PDFs**, configure an OCR provider under **Settings → OCR** and switch to **OCR Layout** in the reader. Switching back to original PDF pages never loses your progress.
:::

---

## Navigation & Centered Reading Line

In Focus Mode, navigation advances smoothly paragraph by paragraph:

| Shortcut / Action | Description |
| :--- | :--- |
| `↑` / `↓` | Previous / next reading paragraph |
| `←` / `→` | Jump to previous / next section |
| **Mouse Wheel** | Scroll one paragraph per notch |
| **Click any paragraph** | Focus directly on that passage |
| **Drag scrollbar** | Snaps to the nearest paragraph upon release |
| `F11` | Toggle borderless fullscreen |

:::note[Why Centered Reading Baseline?]
Traditional readers cause eye fatigue when jumping between paragraphs of different lengths. Torto's Focus Mode starts short units at a fixed, centered baseline and expands downward only for tall units, keeping your gaze calm and focused.
:::

---

## Keyboard Close-Reading Toolkit

Focus Mode provides dedicated shortcuts for seamless keyboard-driven reading:

| Shortcut | Action | Description |
| :--- | :--- | :--- |
| `Space` | Action Bar | Open floating action bar beside the active paragraph |
| `Tab` | Context-Bound AI Chat | Open AI chat session attached to the passage with source citations |
| `1` | Highlight | Highlight the active passage |
| `2` | Note | Add an annotation attached directly to the text |
| `3` | **Sentence Splitting** | Split dense paragraphs into readable sentences, preserving paired punctuation and quotes |
| `4` | **Table to Chart** | Toggle dense data tables between raw text cells and AI-generated charts |
| `0` | **Media & Formula Preview** | Zoom into the active illustration, display formula, or table (`-` / `=` to resize) |
| **Left `Alt`** | **Folded Footnotes & Formula Notes** | Instantly expand or collapse inline footnotes and AI-generated symbol explanations below formulas |
| `Ctrl + H` | **Hide / Show Cursor** | Hide mouse cursor to eliminate screen distraction |
| `Ctrl + F` | Full-Text Search | Fast book search jumping directly to matching paragraphs |
| `Ctrl + T` | Toggle Translation | Switch between original, replaced and bilingual translation |
| `Ctrl + B` / `Ctrl + E` | Sidebars | Toggle the table-of-contents and annotations / AI chat sidebars |
| `Shift + ↑` / `Shift + ↓` | Extend Selection | Extend the text selection up / down by reading unit |
| `Ctrl + Home` / `Ctrl + End` | First / Last Unit | Jump to the first / last reading unit of the book |
| `Ctrl + Q` | Back to Shelf | Return to the cover shelf |

Every shortcut can be customized under **Settings → Shortcuts**.

:::note[Unified Rust Core on Android]
Android is now built inside `TortoTech/torto` and shares the same Rust core via UniFFI. Enable "Focus mode" in the Android reader's typography sheet: swipe vertically to switch or scroll the active unit, swipe horizontally to turn pages, and tap a unit to activate it; "Split by sentence" works there as well.
:::

---

## Deep Dive into Key Capabilities

### 1. Intelligent Sentence Splitting (`3`)
When reading dense academic treatises or intricate prose, press `3` to insert breathing room between individual sentences while keeping quotation marks and citations paired.

### 2. Context-Bound AI Companion & STEM Enhancements (`Tab`)
- **Inline Popup & Pinned Sidebar**: Open an unobtrusive popup next to the unit for quick follow-ups, or expand into a persistent right sidebar alongside equations and figures.
- **Clipboard Screenshots & Web Search**: Besides auto-attaching unit context and illustrations, paste screenshots straight from your clipboard or enable optional web search.
- **Formula Symbols & Table Charts**: Optional AI layout renders math expressions as crisp LaTeX with toggleable symbol notes (`Left Alt`), and `4` flips data tables into visual charts.
- **Slash Commands & Clickable Citations**: Type `/` to invoke `/summary`, `/search`, `/rewrite`, and `/extract`; type `@` for references and jump directly to cited passages via green badge links.

### 3. Markdown Table Export
Complex tables in Focus Mode can be copied directly as clean, formatted Markdown tables (supporting merged cells and multi-line content) for easy pasting into Obsidian, Logseq, or Notion.

### 4. Zero-Distraction Atmosphere
Combining **Hide Cursor (`Ctrl+H`)** with **Borderless Fullscreen (`F11`)** leaves only the written word and your thoughts.
