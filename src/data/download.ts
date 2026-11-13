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
        title: '下载 Torto 小龟阅读 — 全平台安装包与便携版',
        description:
          '下载 Torto（小龟阅读）最新发行版：Windows 64 位 MSI 安装包与便携 ZIP、macOS Apple Silicon / Intel DMG、Android ARM64 / x86_64 APK。',
      },
      kicker: 'UNIFIED RELEASES · TORTOTECH/TORTO',
      h1: '下载 Torto 小龟阅读',
      sub: '桌面端与 Android 移动端统一在 TortoTech/torto 发布，共享同一 Rust 核心与安全校验流程，也可通过 Gitee 镜像加速下载。',
      mirrorLabel: 'Gitee 国内镜像下载',
      mirrorUrl,
      releasesUrl,
      apiUrl,
      recommendedLabel: '系统匹配推荐',
      versionLoading: '正在获取最新版本…',
      versionFallback: '前往 GitHub Releases 下载',
      dlBtn: '立即下载',
      shaLabel: 'SHA-256',
      desktopHeading: '桌面端（Windows & macOS）',
      mobileHeading: '移动端（Android）',
      mobileSub: '已迁入 TortoTech/torto 仓库统一打包，Rust 核心 + Kotlin/Compose 原生交互，最低要求 Android 8.0（API 26）。',
      packages: [
        {
          id: 'win-msi',
          group: 'desktop',
          name: 'Windows 安装版',
          hint: 'Windows 10 / 11（64 位）· MSI 安装包（支持自动更新）',
          match: '-x86_64.msi',
        },
        {
          id: 'win-portable',
          group: 'desktop',
          name: 'Windows 便携版',
          hint: '解压即用免安装 · 书库与配置保存在旁侧 Data 目录',
          match: '-windows-x86_64-portable.zip',
          shaMatch: '-windows-x86_64-portable.zip.sha256',
        },
        {
          id: 'mac-arm64',
          group: 'desktop',
          name: 'macOS（Apple 芯片）',
          hint: 'macOS 15+ · M 系列芯片 · DMG（支持应用内自动更新）',
          match: 'macos-arm64.dmg',
          shaMatch: 'macos-arm64.dmg.sha256',
        },
        {
          id: 'mac-x64',
          group: 'desktop',
          name: 'macOS（Intel 芯片）',
          hint: 'macOS 15+ · Intel 处理器 · DMG（支持应用内自动更新）',
          match: 'macos-x86_64.dmg',
          shaMatch: 'macos-x86_64.dmg.sha256',
        },
        {
          id: 'android-arm64',
          group: 'mobile',
          name: 'Android（ARM64）',
          hint: 'Android 8.0+ · arm64-v8a APK（绝大多数现代手机）',
          match: 'android-arm64-v8a.apk',
          shaMatch: 'android-arm64-v8a.apk.sha256',
        },
        {
          id: 'android-x64',
          group: 'mobile',
          name: 'Android（x86_64）',
          hint: 'Android 8.0+ · x86_64 APK（模拟器 / x86 平板设备）',
          match: 'android-x86_64.apk',
          shaMatch: 'android-x86_64.apk.sha256',
        },
      ],
      shortcutsTitle: '桌面端常用快捷键速查（可于 设置 → 快捷键 自定义）',
      shortcuts: [
        { key: '↑ / ↓', desc: '专注模式上一段 / 下一段' },
        { key: '← / →', desc: '切换上一小节 / 下一小节' },
        { key: 'Space', desc: '唤起单元浮动操作栏' },
        { key: 'Tab', desc: '打开当前段落随段 AI 伴读' },
        { key: '1 / 2', desc: '高亮当前段 / 唤起批注框' },
        { key: '3', desc: '智能按句分段（精读长难句）' },
        { key: '4', desc: '表格与 AI 可视化图表切换' },
        { key: '0', desc: '预览图片、表格或公式（- / = 缩放）' },
        { key: '左 Alt', desc: '展开 / 收起脚注与公式符号备注' },
        { key: 'Ctrl + H', desc: '隐藏 / 显示鼠标光标' },
        { key: 'Ctrl + F', desc: '全书快速检索' },
        { key: 'Ctrl + T', desc: '切换原文 / 译文 / 双语对照' },
        { key: 'Ctrl + B / E', desc: '展开目录 / 批注或对话侧栏' },
        { key: 'Ctrl + ,', desc: '打开设置面板' },
        { key: 'Ctrl + O / Q', desc: '导入书籍 / 返回封面书架' },
        { key: 'F11', desc: '切换无边框沉浸全屏' },
      ],
      notesTitle: '安装、便携模式与升级说明',
      notes: [
        'Windows：首次运行 MSI 若遇到 SmartScreen 提示，点「更多信息」→「仍要运行」即可；如需带走整个书库，推荐使用便携 ZIP，所有书籍、配置与明文凭据（credentials.json）均保存在同目录 Data/ 下，支持内置自动更新与回滚。',
        'macOS（需 macOS 15+）：首次打开若出现安全提示，请在访达右键点击 Torto 选择「打开」或于「系统设置 → 隐私与安全性」允许运行；若需便携模式，在 Torto.app 同级目录新建名为 torto-portable-data 的文件夹即可。应用内支持 Ed25519 签名校验自动更新（GitHub / Gitee 双源）。',
        'Android（需 Android 8.0+）：正式包统一随 TortoTech/torto 发布，不再提供旧版 32 位 armeabi-v7a 构建；绝大多数手机下载 arm64-v8a，应用内「关于」页面支持直接检测更新并支持 Gitee 回退。',
        '完整性校验：Windows 便携 ZIP、macOS DMG 与 Android APK 均附带对应 .sha256 校验文件；Windows MSI 由内置升级器核对 GitHub 发布摘要。',
      ],
      guideTip: '安装完成后，建议查阅以下指南开启进阶能力：',
      guideLinks: [
        { label: '专注模式精读指南', href: `${base}guides/focus-mode/` },
        { label: 'OCR 服务商配置（扫描 PDF 重排）', href: `${base}guides/ocr-providers/` },
        { label: '私有 WebDAV 云同步配置', href: `${base}guides/cloud-storage/` },
      ],
      andText: '、',
      sentenceEnd: '。',
    };
  }

  return {
    meta: {
      title: 'Download Torto Reader — Desktop & Android Releases',
      description:
        'Download Torto Reader from TortoTech/torto: Windows 64-bit MSI & Portable ZIP, macOS Apple Silicon / Intel DMG, and Android ARM64 / x86_64 APKs.',
    },
    kicker: 'UNIFIED RELEASES · TORTOTECH/TORTO',
    h1: 'Download Torto Reader',
    sub: 'Desktop and Android releases are now published together under TortoTech/torto with SHA-256 verification and a Gitee mirror fallback.',
    mirrorLabel: 'Gitee Mirror',
    mirrorUrl,
    releasesUrl,
    apiUrl,
    recommendedLabel: 'Recommended',
    versionLoading: 'Fetching latest release…',
    versionFallback: 'View on GitHub Releases',
    dlBtn: 'Download',
    shaLabel: 'SHA-256',
    desktopHeading: 'Desktop (Windows & macOS)',
    mobileHeading: 'Mobile (Android)',
    mobileSub: 'Now built inside TortoTech/torto with the shared Rust reading core and native Kotlin/Compose UI (requires Android 8.0+ / API 26).',
    packages: [
      {
        id: 'win-msi',
        group: 'desktop',
        name: 'Windows Installer',
        hint: 'Windows 10 / 11 (64-bit) · MSI with SHA-256 updater',
        match: '-x86_64.msi',
      },
      {
        id: 'win-portable',
        group: 'desktop',
        name: 'Windows Portable',
        hint: 'Extract & run · Books and config stay in adjacent Data/ folder',
        match: '-windows-x86_64-portable.zip',
        shaMatch: '-windows-x86_64-portable.zip.sha256',
      },
      {
        id: 'mac-arm64',
        group: 'desktop',
        name: 'macOS (Apple Silicon)',
        hint: 'macOS 15+ · M-series · DMG with signed in-app auto-updates',
        match: 'macos-arm64.dmg',
        shaMatch: 'macos-arm64.dmg.sha256',
      },
      {
        id: 'mac-x64',
        group: 'desktop',
        name: 'macOS (Intel)',
        hint: 'macOS 15+ · Intel · DMG with signed in-app auto-updates',
        match: 'macos-x86_64.dmg',
        shaMatch: 'macos-x86_64.dmg.sha256',
      },
      {
        id: 'android-arm64',
        group: 'mobile',
        name: 'Android (ARM64)',
        hint: 'Android 8.0+ · arm64-v8a APK for most phones',
        match: 'android-arm64-v8a.apk',
        shaMatch: 'android-arm64-v8a.apk.sha256',
      },
      {
        id: 'android-x64',
        group: 'mobile',
        name: 'Android (x86_64)',
        hint: 'Android 8.0+ · x86_64 APK for emulators & x86 tablets',
        match: 'android-x86_64.apk',
        shaMatch: 'android-x86_64.apk.sha256',
      },
    ],
    shortcutsTitle: 'Desktop Keyboard Shortcuts (Customizable in Settings → Shortcuts)',
    shortcuts: [
      { key: '↑ / ↓', desc: 'Previous / next reading unit' },
      { key: '← / →', desc: 'Previous / next section' },
      { key: 'Space', desc: 'Toggle floating action bar' },
      { key: 'Tab', desc: 'Open passage-bound AI chat' },
      { key: '1 / 2', desc: 'Highlight unit / Add marginal note' },
      { key: '3', desc: 'Split dense paragraph by sentence' },
      { key: '4', desc: 'Toggle between table & AI chart' },
      { key: '0', desc: 'Preview figure, table or formula (- / = zoom)' },
      { key: 'Left Alt', desc: 'Toggle footnotes & formula symbol notes' },
      { key: 'Ctrl + H', desc: 'Hide / show mouse cursor' },
      { key: 'Ctrl + F', desc: 'Full-text book search' },
      { key: 'Ctrl + T', desc: 'Toggle original / translation / bilingual' },
      { key: 'Ctrl + B / E', desc: 'Toggle TOC / Notes or Chat sidebar' },
      { key: 'Ctrl + ,', desc: 'Open settings overlay' },
      { key: 'Ctrl + O / Q', desc: 'Import books / Return to shelf' },
      { key: 'F11', desc: 'Toggle borderless fullscreen' },
    ],
    notesTitle: 'Installation, Portable Mode & Verification',
    notes: [
      'Windows: On first launch, click "More info" → "Run anyway" if SmartScreen prompts. For portable use, extract the Portable ZIP into any writable folder—books, settings, and local credentials.json live inside Data/ beside torto.exe, with built-in rollback-safe updates.',
      'macOS (15+ required): If Gatekeeper blocks first launch, right-click Torto.app in Finder → "Open" or allow it in System Settings → Privacy & Security. To enable portable mode on macOS, create a torto-portable-data folder beside Torto.app. In-app updates verify Ed25519 signatures and roll back automatically on failure.',
      'Android (8.0+ required): Released directly from TortoTech/torto alongside desktop builds (32-bit armeabi-v7a is no longer built). Download arm64-v8a for most phones, or x86_64 for emulators; check updates in-app under About.',
      'Checksums: Windows Portable ZIP, macOS DMGs, and Android APKs ship matching .sha256 files; the Windows MSI is verified automatically by the built-in updater against the GitHub release digest.',
    ],
    guideTip: 'After installing, check out these guides to unlock advanced workflows:',
    guideLinks: [
      { label: 'Focus Mode Guide', href: `${base}en/guides/focus-mode/` },
      { label: 'OCR Providers (Scanned PDF Reflow)', href: `${base}en/guides/ocr-providers/` },
      { label: 'Private WebDAV Cloud Sync', href: `${base}en/guides/cloud-storage/` },
    ],
    andText: ', ',
    sentenceEnd: '.',
  };
}
