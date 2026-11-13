import type { Lang } from './landing';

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
        title: '下载 Torto 小龟阅读 — Windows / macOS / Android',
        description:
          '下载 Torto（小龟阅读）最新版本：支持 Windows 安装版与便携版、macOS（Apple Silicon / Intel）以及 Android 手机与平板。',
      },
      kicker: 'DOWNLOAD TORTO',
      h1: '下载 Torto 小龟阅读',
      sub: '免费开源，支持 Windows、macOS 与 Android。若 GitHub 下载较慢，可使用 Gitee 国内镜像。',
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
      mobileHeading: '移动端（Android）',
      mobileSub: '支持 Android 8.0 及以上系统，绝大多数手机请选择 ARM64 版本。',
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
        'Windows：首次安装若出现系统拦截提示，点击「更多信息」→「仍要运行」即可。',
        'macOS（需 15.0+）：首次打开若提示无法验证开发者，请在访达中右键点击 Torto 选择「打开」，或在「系统设置 → 隐私与安全性」中点击「仍要打开」。',
        '便携模式：Windows 版可直接下载便携 ZIP；macOS 版在 Torto.app 同级目录新建名为 torto-portable-data 的文件夹，即可将书库与设置全部保存在该目录中。',
      ],
      guideTip: '安装完成后，可查看以下配置指南：',
      guideLinks: [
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
      title: 'Download Torto Reader — Windows, macOS & Android',
      description:
        'Download the latest Torto Reader release: Windows 64-bit MSI installer & Portable ZIP, macOS Apple Silicon / Intel DMG, and Android APK.',
    },
    kicker: 'DOWNLOAD TORTO',
    h1: 'Download Torto Reader',
    sub: 'Free and open source for Windows, macOS, and Android.',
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
    mobileHeading: 'Mobile (Android)',
    mobileSub: 'Requires Android 8.0 or later. Choose ARM64 for most phones and tablets.',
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
      'Windows: If SmartScreen appears on first launch, click "More info" → "Run anyway".',
      'macOS (15+ required): If macOS blocks first launch, right-click Torto.app in Finder and choose "Open", or allow it in System Settings → Privacy & Security.',
      'Portable Mode: On Windows, use the Portable ZIP; on macOS, create a folder named torto-portable-data next to Torto.app to store all books and settings locally.',
    ],
    guideTip: 'After installing, check out these guides:',
    guideLinks: [
      { label: 'Focus Mode Guide', href: `${base}en/guides/focus-mode/` },
      { label: 'OCR Setup for Scanned PDFs', href: `${base}en/guides/ocr-providers/` },
      { label: 'WebDAV Cloud Sync Setup', href: `${base}en/guides/cloud-storage/` },
    ],
    andText: ', ',
    sentenceEnd: '.',
  };
}
