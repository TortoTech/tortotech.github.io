---
title: 支持的格式与导入方法
description: 查询支持的电子书后缀，导入带图的 Markdown、Kindle 书籍和 Apple Books 导出的 EPUB 文件夹。
---

在书架选择 **导入**。只有几本书时用 **从本地文件导入**。已有分类目录时用 **从文件夹导入**，选择分组和格式，Torto 会一起扫描子文件夹。首次扫描默认勾选 EPUB 和 PDF。

## 支持的格式

只支持没有 DRM 保护的文件。下表的第一列对应文件夹导入时的选项。

| 勾选项 | 可扫描的文件 | 阅读提示 |
| --- | --- | --- |
| EPUB | `.epub` | 支持流式、固定版式和下文介绍的 EPUB 文件夹。 |
| PDF | `.pdf` | 可按原页阅读。桌面端可对文字版 PDF 做[本地重排](../ocr-providers/)。 |
| MOBI/AZW/AZW3 | `.mobi`、`.azw`、`.azw3` | 支持 AZW3（KF8）。0.12.1 加快了大型 Kindle 书籍的打开速度。 |
| FB2/FBZ | `.fb2`、`.fbz`、`.fb2.zip` | 压缩的 FictionBook 无需解压。 |
| CBZ | `.cbz` | 直接打开漫画包。 |
| TXT | `.txt` | 纯文本可按段阅读。 |
| Markdown | `.md`、`.markdown`、`.mdz`、`.md.zip`、`.markdown.zip` | 使用内置排版。普通 `.zip` 请直接选文件。 |
| CHM | `.chm` | 编译的 HTML 帮助文档。 |
| LIT | `.lit` | Microsoft Reader 电子书。 |

## 把 Markdown 和配图一起导入

Torto 会按标题生成目录，支持列表、表格、代码块、脚注和数学公式。请使用本地配图，Torto 不会自动下载网络图片。

例如，`notes.md` 里有一行 `![月相图](images/moon.png)`。导入时保留下列相对路径。

```text
notes/
├── notes.md
└── images/
    └── moon.png
```

- **在电脑上**，可以直接选择 `notes.md`。把图片放在文档同级目录或子目录，避免用绝对路径或 `../`。
- **在手机上**，选择 **从文件夹导入**，选中 `notes` 并勾选 **Markdown**，让应用能同时读取图片。
- **想只传一个文件**，把 `notes.md` 和 `images` 一起压缩成 `notes.md.zip`。每个压缩包只放一份 Markdown 文档。多份笔记可以直接按文件夹导入。

直接选取 `notes.zip` 也能导入。扫描文件夹时，Torto 会跳过这种通用文件名。把压缩包命名为 `notes.mdz`、`notes.md.zip` 或 `notes.markdown.zip` 即可。开启 [WebDAV 同步](../cloud-storage/) 后，已导入的配图会随文档一起同步。

## 导入 Apple Books 导出的 EPUB 文件夹

有些书看起来像一个 `.epub` 文件，实际是一个含有 `META-INF/container.xml` 的文件夹。保留原有目录结构和 `.epub` 后缀，选择 **从文件夹导入**，选中这本书所在的上一级目录并勾选 **EPUB**。Torto 会把整个书籍目录识别成一本书。

## 找不到刚导入的书？

先回到书架，清空搜索内容并检查当前分组。再核对导入时勾选的格式。重复的文件会跳过，单本导入失败不影响其余书籍。导入结束后可以查看失败清单。
