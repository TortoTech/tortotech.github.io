---
title: Page turning, layout and themes
description: Choose columns, pages or continuous scrolling, keep book formatting, save themes and troubleshoot AI layout.
---

## Choose how to move through a book

**On desktop**, move the pointer to the top of the page. Click **A (Reading settings)** and open **Layout → Page turning**. The panel remembers your last tab, even when you open another book.

![Page turning, focus style and formatting controls](/images/showcase/reading-layout-en.webp)

| Content | Available modes | Options |
| --- | --- | --- |
| Reflowable EPUBs, plain text, Markdown and reflowed PDFs | Focus, Columns, Scroll | Select Columns to choose one or two columns. |
| Fixed-layout EPUBs and original PDFs | Pages, Scroll | Select Pages to show one or two pages at once. Zoom using the controls at the bottom right. |

The count selector disappears in Focus and Scroll. Fixed layouts preserve the positions and proportions of each page. You can select and translate text where a text layer exists. Scanned images need [OCR](../ocr-providers/).

**On a phone or tablet**, tap the page and open the reading controls at the bottom. Under **Page turning**, choose **Focus mode**, **Swipe horizontally** or **Scroll vertically**. Focus stops at individual passages. Choose vertical scrolling to move continuously through long chapters.

## Why is book formatting locked?

- To **keep the publisher’s fonts and layout** in a reflowable book, leave Focus and enable book formatting under **Layout** on desktop or **Layout style** on mobile.
- To **choose your own fonts and text size**, turn off book formatting. Focus always uses the built-in styles, so the switch is disabled there.
- **Fixed-layout EPUBs and original PDFs** always use the original page design. For text PDFs, use local reflow on desktop to change fonts or enter Focus.

**Markdown** always uses the built-in layout. See the [import example](../formats/) to keep local images with your notes.

## Save a reading theme

On desktop, open **Fonts** and drag the text size slider. The dot marks the default. Choose a background and brightness under **Colors**. After making changes, open **Themes**, select **Save current settings** and name the theme. Before saving or switching themes, compare the new settings with the originals to check the font, size and colors. You can reuse the saved theme in other books.

![Fonts and the text size slider](/images/showcase/font-settings-en.webp)

Use **Manage themes** to hide or show built-in themes. Use the pencil to rename a custom theme or the trash icon to delete it. Exit management when finished.

## Why is AI layout on but nothing changes?

Check all three conditions.

1. The content is reflowable, such as a flowing EPUB or a reflowed PDF.
2. Book formatting is off.
3. A layout model is configured in **Settings → AI layout**, and AI layout is enabled in the reader. On mobile, look under **Layout style**.

AI layout can identify missed footnotes, quotations and code blocks, convert formula images to LaTeX, explain symbols and generate charts. Relevant text or images are sent to your configured provider. Torto can reuse cached results. Switching back to book formatting keeps those results without applying them.

:::caution[Before deleting the cache]
Selecting **Delete cache** beside AI layout and confirming removes this book’s cached AI layout, translated body text and manually generated passage visualizations. Translated table of contents entries and the glossary remain. If the features are still enabled, reading again may trigger new requests and provider charges.
:::
