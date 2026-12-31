---
title: Supported formats and imports
description: Look up file extensions and import Markdown with images, Kindle books and EPUB folders exported by Apple Books.
---

Choose **Import** on the bookshelf. Use **Import from files** for individual books. Use **Import from folder** to choose a group and scan a folder and its subfolders. The first time you scan a folder, EPUB and PDF are selected by default.

## Supported formats

Torto reads DRM-free files. The first column matches the options in the folder picker.

| Select | Files found in a folder | Reading tips |
| --- | --- | --- |
| EPUB | `.epub` | Includes reflowable and fixed-layout books, plus the EPUB folders described below. |
| PDF | `.pdf` | Read the original pages or [reflow text PDFs locally](../ocr-providers/) on desktop. |
| MOBI/AZW/AZW3 | `.mobi`, `.azw`, `.azw3` | Includes AZW3 (KF8). Torto 0.12.1 opens large Kindle books faster. |
| FB2/FBZ | `.fb2`, `.fbz`, `.fb2.zip` | Keep compressed FictionBook files zipped. |
| CBZ | `.cbz` | Open a comic archive directly. |
| TXT | `.txt` | Read plain text one passage at a time. |
| Markdown | `.md`, `.markdown`, `.mdz`, `.md.zip`, `.markdown.zip` | Uses built-in formatting. Select a plain `.zip` directly. |
| CHM | `.chm` | Compiled HTML Help files. |
| LIT | `.lit` | Microsoft Reader books. |

## Import Markdown with images

Torto builds a table of contents from headings and displays lists, tables, code blocks, footnotes and math. For images, use local files. Torto does not download remote images.

Suppose `notes.md` contains `![Moon phases](images/moon.png)`. Keep the relative path intact when you import the note.

```text
notes/
├── notes.md
└── images/
    └── moon.png
```

- **On desktop**, select `notes.md` directly. Keep images alongside the document or in a subfolder. Avoid absolute paths and `../`.
- **On mobile**, choose **Import from folder**, select `notes` and check **Markdown** so Torto can read the images too.
- **To share a single file**, zip `notes.md` and `images` together as `notes.md.zip`. Include only one Markdown document per archive. For multiple notes, import the folder instead.

You can also select `notes.zip` directly. Folder scans skip generic ZIP names, so use `notes.mdz`, `notes.md.zip` or `notes.markdown.zip` for automatic detection. With [WebDAV sync](../cloud-storage/), imported images travel with the document.

## Import EPUB folders from Apple Books

Some books look like a single `.epub` file but are folders containing `META-INF/container.xml`. Keep the folder structure and the `.epub` suffix. Choose **Import from folder**, select the parent folder and check **EPUB**. Torto treats the whole package as one book.

## Missing a book after import?

Clear your search, check the current group and review the formats you selected. Torto skips duplicate files. If one book fails, the rest of the batch continues. Check the list of failures when the import finishes.
