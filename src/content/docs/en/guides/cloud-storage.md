---
title: Sync your library with WebDAV
description: Connect a cloud drive or your own WebDAV server, continue reading on another device and troubleshoot missing progress.
---

Torto connects directly to your WebDAV provider. It can sync books, reading positions, highlights, notes, reading statistics and PDF reflows created on desktop. Local images included when you [import Markdown](../formats/) sync with the document. You can skip setup if you only read locally.

## Connect your first two devices

1. Start on the device that holds your books. On desktop, open **Settings → Cloud sync** and turn on **WebDAV sync**. On a phone or tablet, open **Me → Cloud sync** and turn on **Enable cloud sync**.
2. Choose a provider to fill in the server address. For a private server or a different endpoint, select **Custom** and enter the WebDAV URL supplied by your provider. Use HTTPS where available.
3. Enter your WebDAV username and password. If your provider requires an app password, create one for Torto. Save the settings and start a sync.
4. Let the first upload finish. On your second device, use the same provider, address and account, then run a sync. Enter credentials separately on each device.

You can import books on desktop during a sync. If a recent import or note is missing on the other device, sync the source device once more, then sync the destination.

## Find your account details

| Service | Preset in Torto | Sign-in tips |
| --- | --- | --- |
| [CSTCloud](https://data.cstcloud.cn/) | `https://data.cstcloud.cn/dav` | Use your cloud drive account. |
| [Nutstore](https://www.jianguoyun.com/) | `https://dav.jianguoyun.com/dav` | Create an app password in third-party app settings and enter your registered email. |
| [InfiniCLOUD](https://infini-cloud.net/en/) | `https://higa.teracloud.jp/dav` | Check Apps Connection on My Page for your Connection ID, Apps Password and actual endpoint. |
| [Koofr](https://app.koofr.net/) | `https://app.koofr.net/dav/Koofr` | Create an app password in account settings. |
| Yandex Disk | `https://webdav.yandex.com` | Check WebDAV access for your account. |
| STRATO HiDrive | `https://webdav.hidrive.strato.com` | Check whether your plan includes WebDAV. |

For a NAS or Nextcloud, copy the full WebDAV URL including its port and path from file settings. A web dashboard or shared file link usually won't work.

## Troubleshooting

- **Sign-in fails.** Check your username, app password and endpoint. If you replaced an app password, save the new one on the affected device.
- **Your book is there but your progress is old.** Check the last successful sync on both devices. Mobile operating systems may pause background tasks. Keep Torto open, tap **Sync** and wait for it to finish.
- **A large book fails to upload.** Check the provider’s storage, transfer and file size limits. Hide passwords and private server addresses in feedback.
