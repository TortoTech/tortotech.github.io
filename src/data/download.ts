import type { Lang } from './landing';

export const appleLinks = {
  store: 'https://apps.apple.com/app/id6840539891',
  beta: 'https://testflight.apple.com/join/XTuNEY4Y',
};

export const linuxFormats = ['deb', 'rpm', 'AppImage', 'flatpak', 'tar.gz'] as const;

export interface DownloadPackage {
  id: string;
  group: 'desktop' | 'mobile';
  name: string;
  hint: string;
  match: string;
  shaMatch?: string;
}

export interface ShortcutEntry {
  key: string;
  desc: string;
}

export interface DownloadContent {
  meta: {
    title: string;
    description: string;
  };
  kicker: string;
  h1: string;
  sub: string;
  mirrorLabel: string;
  mirrorUrl: string;
  releasesUrl: string;
  apiUrl: string;
  recommendedLabel: string;
  versionLoading: string;
  versionFallback: string;
  dlBtn: string;
  shaLabel: string;
  desktopHeading: string;
  mobileHeading: string;
  mobileSub: string;
  packages: DownloadPackage[];
  shortcutsTitle: string;
  shortcuts: ShortcutEntry[];
  notesTitle: string;
  notes: string[];
  guideTip: string;
  guideLinks: { label: string; href: string }[];
  andText: string;
  sentenceEnd: string;
}

export function getDownloadContent(lang: Lang, base: string): DownloadContent {
  const zh = lang === 'zh';
  const releasesUrl = 'https://github.com/TortoTech/torto/releases/latest';
  const mirrorUrl = 'https://gitee.com/TortoTech/torto/releases';
  const apiUrl = 'https://api.github.com/repos/TortoTech/torto/releases/latest';

  if (zh) {
    return {
      meta: {
        title: '下载 Torto 小龟阅读 — Windows / macOS / Linux / Android / iOS',
        description:
          '下载 Windows、macOS、Linux 和 Android 安装包，或通过 App Store 和 TestFlight 在 iPhone 与 iPad 上安装 Torto。',
      },
      kicker: 'DOWNLOAD TORTO',
      h1: '下载 Torto 小龟阅读',
      sub: '选择设备对应的安装包。Gitee 镜像提供 Windows、macOS 和 Android 正式版。',
      mirrorLabel: 'Gitee 国内镜像下载',
      mirrorUrl,
      releasesUrl,
      apiUrl,
      recommendedLabel: '推荐当前系统',
      versionLoading: '正在获取最新版本…',
      versionFallback: '前往 GitHub 下载',
      dlBtn: '立即下载',
      shaLabel: 'SHA-256',
      desktopHeading: '桌面端（Windows & macOS）',
      mobileHeading: '手机与平板',
      mobileSub: 'iPhone 和 iPad 请使用 App Store 或 TestFlight。大多数 Android 设备请选择 ARM64。',
      packages: [
        {
          id: 'win-msi',
          group: 'desktop',
          name: 'Windows 安装版',
          hint: 'Windows 10 / 11（64 位）· MSI 安装包',
          match: '-x86_64.msi',
        },
        {
          id: 'win-portable',
          group: 'desktop',
          name: 'Windows 便携版',
          hint: '免安装解压即用 · 书库与配置保存在同目录 Data 文件夹',
          match: '-windows-x86_64-portable.zip',
          shaMatch: '-windows-x86_64-portable.zip.sha256',
        },
        {
          id: 'mac-arm64',
          group: 'desktop',
          name: 'macOS（Apple 芯片）',
          hint: 'macOS 15+ · M 系列芯片 · DMG',
          match: 'macos-arm64.dmg',
          shaMatch: 'macos-arm64.dmg.sha256',
        },
        {
          id: 'mac-x64',
          group: 'desktop',
          name: 'macOS（Intel 芯片）',
          hint: 'macOS 15+ · Intel 处理器 · DMG',
          match: 'macos-x86_64.dmg',
          shaMatch: 'macos-x86_64.dmg.sha256',
        },
        {
          id: 'android-arm64',
          group: 'mobile',
          name: 'Android（ARM64）',
          hint: 'Android 8.0+ · 主流手机与平板通用 APK',
          match: 'android-arm64-v8a.apk',
          shaMatch: 'android-arm64-v8a.apk.sha256',
        },
        {
          id: 'android-x64',
          group: 'mobile',
          name: 'Android（x86_64）',
          hint: 'Android 8.0+ · 模拟器或 x86 设备 APK',
          match: 'android-x86_64.apk',
          shaMatch: 'android-x86_64.apk.sha256',
        },
      ],
      shortcutsTitle: '桌面端常用快捷键（可在 设置 → 快捷键 中修改）',
      shortcuts: [
        { key: 'Shift + 单击 / 鼠标中键', desc: '在新窗口打开书籍' },
        { key: '↑ / ↓', desc: '专注模式上一段 / 下一段' },
        { key: '← / →', desc: '上一小节 / 下一小节' },
        { key: 'Space', desc: '唤起段落操作栏' },
        { key: 'Tab', desc: '随段 AI 提问' },
        { key: '1 / 2', desc: '高亮当前段 / 添加批注' },
        { key: '3', desc: '长段落按句拆读' },
        { key: '4', desc: '表格与可视化图表切换' },
        { key: '0', desc: '放大预览插图、表格或公式' },
        { key: '左 Alt', desc: '展开 / 收起脚注与公式符号说明' },
        { key: 'Ctrl + H', desc: '隐藏 / 显示鼠标指针' },
        { key: 'Ctrl + F', desc: '全书搜索' },
        { key: 'Ctrl + T', desc: '切换原文 / 译文 / 双语对照' },
        { key: 'Ctrl + B / E', desc: '目录侧栏 / 批注与对话侧栏' },
        { key: 'Ctrl + ,', desc: '打开设置' },
        { key: 'Ctrl + O / Q', desc: '导入书籍 / 返回书架' },
        { key: 'F11', desc: '全屏阅读' },
      ],
      notesTitle: '安装常见问题',
      notes: [
        'Linux 首批 0.12.0 及更早的版本需要手动覆盖安装一次，之后可在设置中检查更新。',
        '安装包附有 SHA-256 链接时，可在安装前核对文件。Linux 每个架构共用一份校验文件。',
        '便携模式：Windows 版可直接下载便携 ZIP；macOS 版在 Torto.app 同级目录新建名为 torto-portable-data 的文件夹，即可将书库与设置全部保存在该目录中。',
      ],
      guideTip: '安装完成后，可查看以下配置指南：',
      guideLinks: [
        { label: '支持的格式与导入方法', href: `${base}guides/formats/` },
        { label: '翻页、排版和主题', href: `${base}guides/reading-layout/` },
        { label: '专注模式指南', href: `${base}guides/focus-mode/` },
        { label: '扫描版 PDF OCR 配置', href: `${base}guides/ocr-providers/` },
        { label: 'WebDAV 云同步配置', href: `${base}guides/cloud-storage/` },
      ],
      andText: '、',
      sentenceEnd: '。',
    };
  }

  return {
    meta: {
      title: 'Download Torto Reader — Windows, macOS, Linux, Android & iOS',
      description:
        'Install Torto on Windows, macOS, Linux or Android, or get the iPhone and iPad app through the App Store or TestFlight.',
    },
    kicker: 'DOWNLOAD TORTO',
    h1: 'Download Torto Reader',
    sub: 'Choose your device below. Gitee mirrors stable builds for Windows, macOS and Android.',
    mirrorLabel: 'Gitee Mirror',
    mirrorUrl,
    releasesUrl,
    apiUrl,
    recommendedLabel: 'Recommended',
    versionLoading: 'Fetching latest version…',
    versionFallback: 'Download on GitHub',
    dlBtn: 'Download',
    shaLabel: 'SHA-256',
    desktopHeading: 'Desktop (Windows & macOS)',
    mobileHeading: 'Phones and tablets',
    mobileSub: 'Use the App Store or TestFlight on iPhone and iPad. Choose ARM64 for most Android devices.',
    packages: [
      {
        id: 'win-msi',
        group: 'desktop',
        name: 'Windows Installer',
        hint: 'Windows 10 / 11 (64-bit) · MSI Installer',
        match: '-x86_64.msi',
      },
      {
        id: 'win-portable',
        group: 'desktop',
        name: 'Windows Portable',
        hint: 'No install needed · Keeps books & settings in local Data/ folder',
        match: '-windows-x86_64-portable.zip',
        shaMatch: '-windows-x86_64-portable.zip.sha256',
      },
      {
        id: 'mac-arm64',
        group: 'desktop',
        name: 'macOS (Apple Silicon)',
        hint: 'macOS 15+ · M-series chips · DMG',
        match: 'macos-arm64.dmg',
        shaMatch: 'macos-arm64.dmg.sha256',
      },
      {
        id: 'mac-x64',
        group: 'desktop',
        name: 'macOS (Intel)',
        hint: 'macOS 15+ · Intel chips · DMG',
        match: 'macos-x86_64.dmg',
        shaMatch: 'macos-x86_64.dmg.sha256',
      },
      {
        id: 'android-arm64',
        group: 'mobile',
        name: 'Android (ARM64)',
        hint: 'Android 8.0+ · Standard APK for most phones',
        match: 'android-arm64-v8a.apk',
        shaMatch: 'android-arm64-v8a.apk.sha256',
      },
      {
        id: 'android-x64',
        group: 'mobile',
        name: 'Android (x86_64)',
        hint: 'Android 8.0+ · APK for emulators & x86 tablets',
        match: 'android-x86_64.apk',
        shaMatch: 'android-x86_64.apk.sha256',
      },
    ],
    shortcutsTitle: 'Desktop Keyboard Shortcuts (Customizable in Settings → Shortcuts)',
    shortcuts: [
      { key: 'Shift + click / Middle click', desc: 'Open in a new window' },
      { key: '↑ / ↓', desc: 'Previous / next paragraph' },
      { key: '← / →', desc: 'Previous / next section' },
      { key: 'Space', desc: 'Open paragraph action bar' },
      { key: 'Tab', desc: 'Ask AI about current paragraph' },
      { key: '1 / 2', desc: 'Highlight paragraph / Add note' },
      { key: '3', desc: 'Split paragraph by sentence' },
      { key: '4', desc: 'Toggle table & visual chart' },
      { key: '0', desc: 'Preview figure, table or formula' },
      { key: 'Left Alt', desc: 'Toggle footnotes & formula symbol notes' },
      { key: 'Ctrl + H', desc: 'Hide / show mouse cursor' },
      { key: 'Ctrl + F', desc: 'Search in book' },
      { key: 'Ctrl + T', desc: 'Toggle original / translation / bilingual' },
      { key: 'Ctrl + B / E', desc: 'Toggle TOC / Notes & AI sidebar' },
      { key: 'Ctrl + ,', desc: 'Open settings' },
      { key: 'Ctrl + O / Q', desc: 'Import books / Back to shelf' },
      { key: 'F11', desc: 'Toggle fullscreen' },
    ],
    notesTitle: 'Installation FAQ',
    notes: [
      'If you installed the first Linux build of 0.12.0 or an older version, install the new package manually once to enable update checks.',
      'Use the SHA-256 link where available to check your download. On Linux, one file covers all formats for each architecture.',
      'Portable Mode: On Windows, use the Portable ZIP; on macOS, create a folder named torto-portable-data next to Torto.app to store all books and settings locally.',
    ],
    guideTip: 'After installing, check out these guides:',
    guideLinks: [
      { label: 'Supported formats and imports', href: `${base}en/guides/formats/` },
      { label: 'Page turning, layout and themes', href: `${base}en/guides/reading-layout/` },
      { label: 'Focus Mode Guide', href: `${base}en/guides/focus-mode/` },
      { label: 'OCR Setup for Scanned PDFs', href: `${base}en/guides/ocr-providers/` },
      { label: 'WebDAV Cloud Sync Setup', href: `${base}en/guides/cloud-storage/` },
    ],
    andText: ', ',
    sentenceEnd: '.',
  };
}
