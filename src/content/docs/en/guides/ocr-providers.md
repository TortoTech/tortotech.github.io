---
title: PDF reflow and OCR
description: Choose local reflow or cloud OCR, set up PaddleOCR or MinerU on desktop and continue reading on mobile.
---

## Decide whether you need OCR

Open a PDF on desktop and try selecting and copying a paragraph. If the text is complete and in the right order, start with **local reflow**. Switch back to the original pages to check figures, printed page numbers or the original layout.

For image-only scans or missing and scrambled text, try cloud OCR. This sends document content to the selected provider. Check that you can share the file and review the provider’s current limits, quotas and fees.

## Set up a provider

Open **Settings → PDF OCR** on desktop and enable **Document recognition**. Choose a provider and a recognition model.

| Provider | Where to get credentials | Field in Torto |
| --- | --- | --- |
| PaddleOCR | Sign in to [Baidu AI Studio](https://aistudio.baidu.com/paddleocr/task) and find the access token in the API instructions. | Access Token |
| MinerU | Sign in to [MinerU API management](https://mineru.net/apiManage/docs) and create or copy a token. | API Token |

Torto includes the service addresses. Your token is stored locally and used to authenticate requests to the provider. Keep it out of feedback and screenshots.

## Read the reflowed book

1. Open the PDF and start OCR in the reader. Large files can take time.
2. Select the reflowed version to adjust text size or enable [Focus Mode](../focus-mode/).
3. To continue on another device, complete [WebDAV sync](../cloud-storage/) on desktop first. Then sync the same book and the reflowed content on your phone or tablet.

If recognition fails, check that the token belongs to the chosen provider, has not expired and that the file size and page count fit the provider’s limits. When switching providers, change the token too.
