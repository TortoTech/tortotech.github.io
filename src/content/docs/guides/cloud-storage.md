---
title: 用 WebDAV 同步书库
description: 连接网盘或自建 WebDAV，在另一台设备上继续阅读，并排查登录失败和进度未更新的问题。
---

Torto 直接连接你选择的 WebDAV 服务。可以同步书籍、阅读进度、高亮、想法、阅读统计，以及电脑上生成的 PDF 重排结果。[导入 Markdown](../formats/) 时读入的本地配图也会随文档同步。只在本机阅读时无需配置。

## 第一次连接

1. 在已有书籍的电脑上打开 **设置 → 云同步**，开启 **WebDAV 同步**。手机和平板从 **我 → 云同步** 进入，打开 **启用云同步**。
2. 选择云盘提供商。预设会填入服务器地址。使用个人服务器或专属节点时，选择 **自定义**，填写服务商给出的 WebDAV 地址，建议使用 HTTPS。
3. 填入 WebDAV 用户名和密码。如果网盘要求应用密码，请为 Torto 单独生成一个。保存设置并发起同步。
4. 首次上传可能需要较长时间。等第一台设备同步完成，在第二台设备上配置同一服务、地址和账号，再执行同步。各台设备都需要单独填写凭据。

电脑同步时可以继续导入书籍。刚导入的书或新批注未出现在另一台设备时，先在来源设备上完成一次同步，再在目标设备上同步。

## 找到正确的账号和地址

| 服务 | 应用内预设地址 | 登录提示 |
| --- | --- | --- |
| [中国科技云盘](https://data.cstcloud.cn/) | `https://data.cstcloud.cn/dav` | 使用云盘账号 |
| [坚果云](https://www.jianguoyun.com/) | `https://dav.jianguoyun.com/dav` | 在第三方应用管理中添加应用密码，用户名填注册邮箱 |
| [InfiniCLOUD](https://infini-cloud.net/en/) | `https://higa.teracloud.jp/dav` | 在 My Page 的 Apps Connection 查看 Connection ID、Apps Password 和实际节点 |
| [Koofr](https://app.koofr.net/) | `https://app.koofr.net/dav/Koofr` | 在账号设置中创建应用密码 |
| Yandex Disk | `https://webdav.yandex.com` | 检查账号是否允许 WebDAV 访问 |
| STRATO HiDrive | `https://webdav.hidrive.strato.com` | 检查套餐是否包含 WebDAV |

自建 NAS 或 Nextcloud 请复制文件设置中的 WebDAV 地址，包含端口和完整路径。浏览器中的网盘首页或文件分享链接通常不能用于同步。

## 同步没有完成怎么办？

- **提示登录失败**。检查账号、应用密码和服务器地址。更换或撤销应用密码后，在对应设备上重新保存。
- **书架有书，进度却没更新**。先检查两台设备的上次同步时间。手机切到后台后，系统可能暂停任务。把应用留在前台，点击 **同步** 并等到完成。
- **大书上传失败**。检查网盘的剩余空间、流量和单文件大小限制。反馈问题时请遮住密码和私人服务器地址。
