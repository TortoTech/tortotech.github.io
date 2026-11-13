export type Lang = 'zh' | 'en';

export interface StoryVariant {
  id: string;
  label: string;
  image: string;
  imageAlt: string;
  calloutBadge: string;
  calloutText: string;
}

export interface StoryInset {
  image: string;
  alt: string;
  label: string;
}

export interface StoryStep {
  id: string;
  title: string;
  summary: string;
  keyHints: string[];
  image: string;
  imageAlt: string;
  calloutBadge: string;
  calloutText: string;
  variants?: StoryVariant[];
  insets?: StoryInset[];
}

export interface ScrollyChapterData {
  id: string;
  num: string;
  kicker: string;
  title: string;
  subtitle: string;
  steps: StoryStep[];
}

export interface StatSlide {
  id: string;
  label: string;
  metric: string;
  caption: string;
  image: string;
  imageAlt: string;
  calloutBadge: string;
  calloutText: string;
}

export interface PlatformCard {
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface EcosystemItem {
  icon: string;
  title: string;
  text: string;
}

export interface LandingContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    showcase: string;
    stats: string;
    platforms: string;
    docs: string;
    download: string;
    langSwitch: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaDocs: string;
    bannerAlt: string;
    bannerCaption: string;
    pills: string[];
    scrollCue: string;
  };
  ui: {
    zoomHint: string;
    closeLightbox: string;
    stepOf: string;
  };
  chapters: ScrollyChapterData[];
  stats: {
    id: string;
    num: string;
    kicker: string;
    title: string;
    subtitle: string;
    quote: string;
    slides: StatSlide[];
  };
  platforms: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    cards: PlatformCard[];
  };
  ecosystem: {
    kicker: string;
    title: string;
    subtitle: string;
    items: EcosystemItem[];
  };
  banner: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaGitee: string;
  };
  footer: {
    copy: string;
    docs: string;
    releases: string;
    gitee: string;
    thanks: string;
  };
}

export function getLandingContent(lang: Lang, base: string): LandingContent {
  const zh = lang === 'zh';
  const docsHref = zh ? `${base}docs/` : `${base}en/docs/`;
  const downloadHref = zh ? `${base}download/` : `${base}en/download/`;
  const s = (name: string) => `${base}images/showcase/${name}`;

  if (zh) {
    return {
      meta: {
        title: 'Torto 小龟阅读 — 为 ADHD 与理工科文献而生的原生电子书阅读器',
        description:
          'Torto（小龟阅读）是一款基于 Rust 原生渲染管线（egui + Parley + Vello + wgpu）打造的本地优先跨平台电子书阅读器，支持专注模式、Typst 级排版、公式转 LaTeX 符号说明、表格可视化、双模 AI 伴读与 WebDAV 同步。',
      },
      nav: {
        showcase: '功能叙事',
        stats: '阅读统计',
        platforms: '跨端生态',
        docs: '使用文档',
        download: '立即下载',
        langSwitch: 'English',
      },
      hero: {
        badge: 'AGPL-3.0 开源 · Rust 原生引擎 · Windows · macOS · Android',
        titlePrefix: '为 ADHD 与理工科文献而生的',
        titleHighlight: '原生电子书阅读器',
        lead:
          '告别臃肿的浏览器套壳与跳动的视线。自研 Rust 渲染管线结合 Typst 排版算法，以语义单元锚定专注阅读，自带公式转 LaTeX 符号备注、表格变图表与紧扣原文的 AI 伴读。',
        ctaPrimary: '免费下载安装',
        ctaSecondary: '阅读特性演示',
        ctaDocs: '使用文档',
        bannerAlt: 'Torto 小龟阅读器品牌插画横幅',
        bannerCaption: '原生桌面端与 Android 统一由 TortoTech/torto 构建发布',
        pills: [
          '无 WebView · 极低内存',
          'Typst 排版算法',
          '按段聚焦 · 按句拆读',
          '公式符号备注 · 表格转图表',
        ],
        scrollCue: '向下滚动，逐帧体验核心阅读流程',
      },
      ui: {
        zoomHint: '点击大图预览',
        closeLightbox: '关闭预览',
        stepOf: '步骤',
      },
      chapters: [
        {
          id: 'showcase',
          num: '01',
          kicker: 'NATIVE SPEED & TYPESETTING',
          title: '性能快、排版舒服：原生 Rust 与 Typst 级版面',
          subtitle:
            '从解析、断行到 GPU 渲染全部在 Rust 内完成；不嵌套 WebView，打开百本藏书与大部头专著依旧轻盈顺滑。',
          steps: [
            {
              id: 'native-shelf',
              title: 'Rust 原生引擎，低内存秒开书库',
              summary:
                '基于 egui、Parley、Vello 与 wgpu 自研渲染管线。封面书架直接呈现阅读进度、完读状态与全库搜索，Windows 集成原生自定义标题栏，常用字体按需后台下载。',
              keyHints: ['↑ ↓', 'Enter', 'Ctrl + O'],
              image: s('shelf-library.webp'),
              imageAlt: 'Torto 本地封面书架与极简顶栏界面',
              calloutBadge: '原生书架',
              calloutText: '顶部集成搜索、导入、统计、WebDAV 同步、应用内反馈与设置入口，纯键盘方向键即可选书。',
            },
            {
              id: 'typst-en',
              title: '实现 Typst 排版算法，两端对齐与断词均衡',
              summary:
                '引入源自 Typst 的全局断行优化与英文连字符（Hyphenation）计算，让学术专著与文献段落保持匀称灰度和舒适行宽，告别参差不齐的行尾。',
              keyHints: ['Ctrl + ,'],
              image: s('typst-en.webp'),
              imageAlt: '英文理工科书籍的 Typst 两端对齐与断词排版效果',
              calloutBadge: 'Typst 算法',
              calloutText: '正文中的 Fig. 4.13b 与 [1][2] 均自动识别为高亮可交互链接，周边非激活段落柔化退后。',
            },
            {
              id: 'typst-zh',
              title: '中文标点挤压与中西混排协调',
              summary:
                '精细处理中文避头尾、标点挤压与中西文混排间距，继承斜体强调的中文语境也会自动转为更易辨识的醒目字重，久读不累眼。',
              keyHints: ['Ctrl + ,'],
              image: s('typst-zh.webp'),
              imageAlt: '中文非虚构书籍与英文字母序列混排效果',
              calloutBadge: '统一版式',
              calloutText: '一键规范全书字号、行距与段落呼吸感，也可随时切回单栏、双栏或原书自带样式。',
            },
            {
              id: 'font-by-lang',
              title: '按书籍语种分别指定主字体与混排字体',
              summary:
                '中日韩书籍与拉丁语系书籍互不妥协：为中文书配上「霞鹜文楷 + Literata」混排，为代码段指定 Fira Code，跨语种文献也能各自优雅。',
              keyHints: ['设置 → 排版'],
              image: s('font-settings.webp'),
              imageAlt: '按中日韩与其他语言书籍分别配置主字体、混排字体与代码字体',
              calloutBadge: '分语种字体',
              calloutText: '默认字体在后台按需拉取并跨版本保留，无需手动折腾字库安装。',
            },
          ],
        },
        {
          id: 'focus-adhd',
          num: '02',
          kicker: 'DESIGNED FOR ADHD & CLOSE READING',
          title: '专为 ADHD 设计：按段聚焦，全键盘不离手',
          subtitle:
            '书不再是一页页冷冰冰的纸框，而是有意义的语义单元。同一段正文下，感受从稳住视线、高亮批注到长难句拆读的丝滑闭环。',
          steps: [
            {
              id: 'focus-styles',
              title: '居中起读线锚定 · 两种聚焦样式随心切换',
              summary:
                '较短段落固定从视野中心舒适基线开始，消除不同段落切换导致的视线上下跳动。支持「淡化周边段落」与「高亮当前段落」两种视觉模式。',
              keyHints: ['↑ / ↓', '滚轮'],
              image: s('focus-dim.webp'),
              imageAlt: '专注模式：淡化周边段落聚焦当前段',
              calloutBadge: '聚焦样式',
              calloutText: '点击上方按钮可对比「淡化周边段落」与「背景高亮当前段」两种视觉锚定效果。',
              variants: [
                {
                  id: 'dim',
                  label: '样式 A：淡化周边',
                  image: s('focus-dim.webp'),
                  imageAlt: '专注模式：淡化周边非激活段落',
                  calloutBadge: '淡化周边',
                  calloutText: '当前段落与前置小节标题保持清晰锐利，其余文本以 45% 透明度退后，极度减少视觉干扰。',
                },
                {
                  id: 'highlight',
                  label: '样式 B：背景高亮',
                  image: s('focus-highlight.webp'),
                  imageAlt: '专注模式：淡绿背景高亮当前段落',
                  calloutBadge: '高亮当前段',
                  calloutText: '以温润浅绿底色框定当前阅读单元，清晰标注视线落点，桌面端可随时切换。',
                },
              ],
            },
            {
              id: 'keyboard-highlight',
              title: '按下 1：随手高亮当前段，位置持久锚定',
              summary:
                '不需要拖鼠标找菜单，看到重点直接按 1 为当前段落打上高亮；即使之后调整字号、更换设备云同步或重排，标注依然精准落回原文。',
              keyHints: ['1'],
              image: s('action-highlight.webp'),
              imageAlt: '按下 1 快速高亮当前阅读段落',
              calloutBadge: '快捷键 1',
              calloutText: '再次按下 1 即可取消段落高亮；选中已有划线还可直接编辑或合并重叠高亮。',
            },
            {
              id: 'keyboard-note',
              title: '按下 2：原地浮出批注框，灵感不中断',
              summary:
                '按 2 在当前段落旁直接呼出批注输入条，写完回车收起。所有心得按章节自动归档，后续可通过批注列表或全文检索直接跳回对应段落。',
              keyHints: ['2'],
              image: s('action-note.webp'),
              imageAlt: '按下 2 在段落右侧唤起批注输入框',
              calloutBadge: '快捷键 2',
              calloutText: '批注气泡紧贴当前聚焦段右侧展开，不遮挡正文，写完即回流。',
            },
            {
              id: 'sentence-split',
              title: '按下 3：长难段一键按句拆读',
              summary:
                '遇到逻辑密集、动辄十几行的学术长段落，按 3 立即按句子边界拆分成独立短行，成对引号、括号与脚注标号完好保留，再按一次恢复原段。',
              keyHints: ['3'],
              image: s('sentence-split.webp'),
              imageAlt: '按下 3 将密集长段落按句拆分成清晰短句',
              calloutBadge: '快捷键 3',
              calloutText: '对比上一步同一段《住专危机》正文：按句拆开后每句独立换行，极大降低阅读压迫感。',
            },
          ],
        },
        {
          id: 'stem-toolkit',
          num: '03',
          kicker: 'STEM LITERATURE POWERHOUSE',
          title: '理工科硬核交互：公式符号、引用预览与图表变形',
          subtitle:
            '看论文和技术专著最怕满屏图片公式、前后翻找图注与干巴巴的数据表。Torto 把这些繁琐动作都缩成一次按键。',
          steps: [
            {
              id: 'formula-latex',
              title: '公式图片转原生 LaTeX，清晰且可复制',
              summary:
                '电子书里常把公式存成低清小图。可选 AI 排版会自动识别文字或图片公式并原生重绘为矢量数学排版，支持点击预览与直接复制 LaTeX 源码。',
              keyHints: ['0', 'Ctrl + C'],
              image: s('formula-latex.webp'),
              imageAlt: '原生矢量渲染的 LaTeX 独立数学公式 (3.22)',
              calloutBadge: '原生公式渲染',
              calloutText: '识别失败时自动回退保留原图，绝不丢失原书内容；独立公式前后自动留白。',
            },
            {
              id: 'formula-symbols',
              title: '按下左 Alt：公式下方展开 AI 符号说明',
              summary:
                '读到 Eq. (3.22) 却忘了 P、P_s、|P| 代表什么？按下左 Alt 键，即刻在公式正下方展开各变量定义（自动适配你的目标语言），无需翻回前面找符号表。',
              keyHints: ['左 Alt'],
              image: s('formula-symbols.webp'),
              imageAlt: '在公式下方直接展开 G、S、s、P、Ps 等符号含义备注',
              calloutBadge: '快捷键 左 Alt',
              calloutText: '同一页公式下方原地展开 7 个变量释义，再次按下即可收起，保持页面整洁。',
            },
            {
              id: 'footnote-popup',
              title: '提取文内脚注，页边浮窗即看即关',
              summary:
                '文献里的 [1]、[2] 注释不必跳到章节末尾打断阅读。按左 Alt 或点击上标，页边精准弹出完整引文与链接备注，再次按键或点击空白处即刻收起。',
              keyHints: ['左 Alt'],
              image: s('footnote-popup.webp'),
              imageAlt: '右侧浮窗原位预览 [1] 与 [2] 学术文献脚注',
              calloutBadge: '折叠脚注弹窗',
              calloutText: '弹窗智能避让正文区域并自动对齐脚注位置，长注释支持内部分页与复制。',
            },
            {
              id: 'figure-preview',
              title: '自动识别 Fig. / Table 编号，点击或按 0 原位看图',
              summary:
                '哪怕原书没做超链接，阅读器也能自动识别正文中的 Fig. 4.13b、Table 1.1 等引用编号；点击或按 0 原位弹出高清大图与完整图注，支持滚轮缩放与按序切换。',
              keyHints: ['0', '← / →', '- / ='],
              image: s('figure-preview.webp'),
              imageAlt: '点击 Fig. 4.13b 弹出带完整图注的高清图表预览框',
              calloutBadge: '引用关联预览',
              calloutText: '一次打开即可通过左右方向键按阅读顺序切换该段落引用的多张子图或表格。',
            },
            {
              id: 'table-text',
              title: '图片表格转文字，一键复制标准 Markdown',
              summary:
                'AI 排版将扫描或图片版统计表转为可选中、可跨设备随字号重排的真文字表格，并支持点击一键复制为 Markdown 贴进 Obsidian / Notion 笔记。',
              keyHints: ['Space'],
              image: s('table-text.webp'),
              imageAlt: '原生重排的 TABLE 1.1 学术统计表格与表注',
              calloutBadge: '表格文字化',
              calloutText: '表题、表注（NOTE）与表格主体绑定为一个完整语义单元，不被分页截断。',
            },
            {
              id: 'table-chart',
              title: '按下 4：枯燥数据表一键切换为可视化图表',
              summary:
                '面对多维对比数字表按下 4，AI 自动选型并原生渲染成柱状图或折线图（图例与标题跟随你的翻译目标语言），再按一次 4 切回原始数据表对照。',
              keyHints: ['4'],
              image: s('table-chart.webp'),
              imageAlt: '按下 4 将 TABLE 1.1 原地切换为分组柱状图',
              calloutBadge: '快捷键 4',
              calloutText: '同一页 TABLE 1.1 原地变身为彩色分组柱状图，趋势一目了然。',
            },
          ],
        },
        {
          id: 'ai-companion',
          num: '04',
          kicker: 'DUAL-MODE AI READING COMPANION',
          title: '紧扣原文的双模 AI 伴读：问得准、跳得回',
          subtitle:
            '不脱离书本上下文空谈。无论随段随问还是全书深聊，当前段落的图片、脚注和精确原文引用都在模型视野里。',
          steps: [
            {
              id: 'ai-inline',
              title: '段落模式（按 Tab）：紧贴当前段，不串上下文',
              summary:
                '按下 Tab 在当下段落旁展开轻量提问条，自动附带该段文字、插图与脚注；可一键开启联网搜索补充最新背景，每个段落各自持有独立对话历史。',
              keyHints: ['Tab'],
              image: s('ai-inline.webp'),
              imageAlt: '按下 Tab 在当前段落旁打开随段 AI 提问悬浮框',
              calloutBadge: '随段对话 Tab',
              calloutText: '输入框内置联网搜索开关（地球图标），提问时无需重复粘贴原文。',
            },
            {
              id: 'ai-sidebar',
              title: '全书侧栏 + / 技能 + 原文绿色溯源角标',
              summary:
                '拖拽调整宽度的侧边栏支持全书级讨论，支持粘贴剪贴板图片提问、输入 / 唤起内置阅读技能、输入 @ 添加引用；回答附带绿色原文角标，点击直接跳回书中对应段落核验。',
              keyHints: ['/', '@', 'Ctrl + V'],
              image: s('ai-sidebar.webp'),
              imageAlt: '可调宽全书 AI 侧边栏，支持斜杠技能与原文溯源角标',
              calloutBadge: '全书侧栏 & /技能',
              calloutText: '右侧浮卡展示输入 / 唤起的 4 个阅读技能，以及 /summary 生成的带绿标原文跳转回答。',
              insets: [
                {
                  image: s('ai-skills.webp'),
                  alt: '/summary、/search、/rewrite、/extract 斜杠阅读技能列表',
                  label: '/ 技能菜单',
                },
                {
                  image: s('ai-citations.webp'),
                  alt: '带绿色可点击原文跳转角标的 /summary 回答示例',
                  label: '原文溯源角标',
                },
              ],
            },
          ],
        },
      ],
      stats: {
        id: 'stats',
        num: '05',
        kicker: 'EAT YOUR OWN DOG FOOD',
        title: '真实读书人的时间刻度：我用它读完了 10 多本书',
        subtitle:
          '从个人日常精读需求打磨半年而来。五分钟无操作自动暂停计时，客观沉淀你的每一分钟阅读时长、每本书的完读历程与多端同步记录。',
        quote: '“我信奉名言 Eat your own dog food，用这个阅读器已经看完 10 多本书了。” —— 作者 bobox',
        slides: [
          {
            id: 'week',
            label: '周维度分布',
            metric: '6h 16m · 本周 7 天 · 19 本书',
            caption: '按周 / 月 / 年 / 总切换时间轴，柱状图直观呈现每日专注阅读时长分布。',
            image: s('stats-week.webp'),
            imageAlt: 'Torto 周阅读统计：6小时16分钟，柱状图展示每日时长',
            calloutBadge: '周统计视图',
            calloutText: '点击任意柱状或底部书目卡片，立即下钻单书详情与每日记录。',
          },
          {
            id: 'book',
            label: '单书完读档案',
            metric: '《以日为鉴》· 100% · 4h 34m · 26 处高亮',
            caption: '清晰记录入库日期、开读时间、完读日期、累计高亮批注数与按天阅读历史。',
            image: s('stats-book.webp'),
            imageAlt: '单书详情页展示阅读进度、累计时长、高亮次数与每日阅读历史',
            calloutBadge: '单书档案',
            calloutText: '多设备通过 WebDAV 自动合并阅读时钟与完读状态，换设备不丢记录。',
          },
          {
            id: 'all',
            label: '累计里程碑',
            metric: '85h 47m · 55 天 · 读过 82 本 · 读完 12 本',
            caption: '真实的长期实战打磨数据：持续半年日常精读沉淀出来的工具手感。',
            image: s('stats-all.webp'),
            imageAlt: '总计阅读统计：85小时47分钟，55天，读过82本，读完12本',
            calloutBadge: '作者实测数据',
            calloutText: '总榜直观对比全书库投入时间分布，见证长周期知识积累。',
          },
        ],
      },
      platforms: {
        id: 'platforms',
        kicker: 'UNIFIED ARCHITECTURE',
        title: '桌面与移动端，已统一合入 Torto 主仓库构建发布',
        subtitle:
          '不再割裂维护两套内核。桌面端与 Android 共享同一套 Rust 核心管线（app-core + formats + layout + reader），阅读进度、高亮批注、PDF 重排与统计模型完全一致。',
        cards: [
          {
            badge: '桌面端 · Windows & macOS',
            title: 'Windows 10/11 & macOS 15+',
            subtitle:
              'egui + Parley + Vello + wgpu 全原生渲染，零浏览器依赖。支持 Windows 便携解压版与 macOS 旁置文件夹便携模式（torto-portable-data），以及应用内签名校验自动更新。',
            highlights: [
              'Windows 64 位 MSI 安装包与免安装便携 ZIP',
              'macOS Apple Silicon (arm64) 与 Intel (x86_64) 原生 DMG',
              '支持经典单栏 / 双栏 / 纵滑视图与全自定义快捷键',
            ],
            primaryLabel: '下载桌面端',
            primaryHref: downloadHref,
            secondaryLabel: 'Torto GitHub 仓库',
            secondaryHref: 'https://github.com/TortoTech/torto',
          },
          {
            badge: '移动端 · Android (同仓发布)',
            title: 'Android 8.0+ · Rust Core + Compose',
            subtitle:
              '已从旧版独立仓库迁回 TortoTech/torto 同仓统一发布！底层通过 UniFFI 直接运行桌面同款 Rust 排版、AI 调度与 WebDAV 同步核心，前端采用 Kotlin + Jetpack Compose 原生交互（iOS 版开发中）。',
            highlights: [
              '与桌面端共用同一 GitHub / Gitee Release 版本节奏',
              '提供 ARM64 (arm64-v8a) 与 x86_64 双架构签名 APK',
              '完整支持专注模式、按句分段、双语翻译、AI 排版与阅读统计',
            ],
            primaryLabel: '下载 Android APK',
            primaryHref: downloadHref,
            secondaryLabel: '查看 Android 架构说明',
            secondaryHref: 'https://github.com/TortoTech/torto/blob/main/docs/android.md',
          },
        ],
      },
      ecosystem: {
        kicker: 'LOCAL-FIRST ECOSYSTEM',
        title: '开源透明、私有直连的完整阅读底座',
        subtitle: '没有强制账号、没有阅读追踪、没有中心服务器中转；你的书库和 API 密钥完全掌握在自己手中。',
        items: [
          {
            icon: '📚',
            title: '全格式直读兼容',
            text: '直接导入阅读无 DRM 的 EPUB、MOBI、AZW / AZW3、FB2 / FBZ、CBZ 漫画、CHM 资料与 PDF，支持封面去重与目录恢复。',
          },
          {
            icon: '📄',
            title: 'PDF 本地重排与云端 OCR',
            text: '文字型 PDF 本地自动过滤页眉页脚与断词直接重排；扫描版 PDF 接入 PaddleOCR 或 MinerU 转文字后，即可与 EPUB 一样进入专注模式。',
          },
          {
            icon: '🌐',
            title: '双语对照与专家术语表',
            text: '支持正文与目录同步翻译（原文替换或双语对照）；开启「专家翻译」后按书自动积累专有名词术语表，长书译名始终统一。',
          },
          {
            icon: '☁️',
            title: 'WebDAV 私有云盘同步',
            text: '内置中国科技云（20GB 免费高速）、坚果云、InfiniCLOUD、Koofr、Yandex、HiDrive 及自定义 NAS 预设，书库、进度、批注、统计与 PDF 重排直连同步。',
          },
          {
            icon: '🤖',
            title: '15+ AI 提供商自由接入',
            text: '支持 OpenAI、Anthropic、Gemini、DeepSeek、OpenRouter、SiliconFlow、xAI、Groq、Mistral、Moonshot、MiniMax、Z.ai、Ollama、llama.cpp 及自定义兼容端点。',
          },
          {
            icon: '🔒',
            title: '隐私优先 · AGPL-3.0 开源',
            text: '所有电子书、统计与凭据（credentials.json）仅保存在本机或你的便携目录，不上传书库；GitHub Releases 与 Gitee 镜像均附带 SHA-256 校验。',
          },
        ],
      },
      banner: {
        title: '打开一本书，把注意力还给文字本身',
        subtitle: '免费下载 Torto 小龟阅读，支持 Windows 10/11、macOS 15+ 与 Android 8.0+。',
        ctaPrimary: '前往下载页',
        ctaGitee: 'Gitee 国内镜像',
      },
      footer: {
        copy: '© {year} Torto 小龟阅读 · 基于 AGPL-3.0-only 协议开源',
        docs: '使用文档',
        releases: 'GitHub Releases',
        gitee: 'Gitee 镜像',
        thanks: '鸣谢 LINUX DO',
      },
    };
  }

  return {
    meta: {
      title: 'Torto Reader — A Native Ebook Reader Built for ADHD & STEM Literature',
      description:
        'Torto is a local-first, native Rust ebook reader (egui + Parley + Vello + wgpu) for Windows, macOS and Android. Built for ADHD focus and STEM reading with Typst typesetting, LaTeX formula symbol notes, table-to-chart visualization, and grounded AI.',
    },
    nav: {
      showcase: 'Showcase',
      stats: 'Stats',
      platforms: 'Platforms',
      docs: 'Docs',
      download: 'Download',
      langSwitch: '简体中文',
    },
    hero: {
      badge: 'AGPL-3.0 Open Source · Native Rust · Windows · macOS · Android',
      titlePrefix: 'A Native Ebook Reader Built for ',
      titleHighlight: 'ADHD & STEM Reading',
      lead:
        'No browser bloat, no jumping eye lines. Powered by a custom Rust pipeline and Typst-inspired linebreaking, Torto anchors one semantic unit at a time—with LaTeX formula symbol notes, instant table-to-chart views, and source-cited AI chat.',
      ctaPrimary: 'Download Free',
      ctaSecondary: 'Explore the Scroll Tour',
      ctaDocs: 'Read Docs',
      bannerAlt: 'Torto Reader illustrated brand banner',
      bannerCaption: 'Unified Desktop & Android releases in TortoTech/torto',
      pills: [
        'No WebView · Low Memory',
        'Typst Linebreaking',
        'Focus Mode · Sentence Split',
        'Formula Notes · Table Charts',
      ],
      scrollCue: 'Scroll down to walk through the reading workflow',
    },
    ui: {
      zoomHint: 'Click to enlarge',
      closeLightbox: 'Close preview',
      stepOf: 'Step',
    },
    chapters: [
      {
        id: 'showcase',
        num: '01',
        kicker: 'NATIVE SPEED & TYPESETTING',
        title: 'Fast & Composed: Native Rust Pipeline Meets Typst Typography',
        subtitle:
          'Parsing, linebreaking, pagination, and GPU rendering run natively in Rust—opening dense technical libraries with minimal memory.',
        steps: [
          {
            id: 'native-shelf',
            title: 'Pure Rust Engine with Instant Local Shelf',
            summary:
              'Built on egui, Parley, Vello, and wgpu with zero WebView overhead. Browse covers with live reading progress, completion badges, and instant search; default fonts download quietly in the background.',
            keyHints: ['↑ ↓', 'Enter', 'Ctrl + O'],
            image: s('shelf-library.webp'),
            imageAlt: 'Torto local cover bookshelf with 105 books and custom titlebar controls',
            calloutBadge: 'UI Callout (Shelf)',
            calloutText:
              'Search bar ("Search across 105 books") on the left; top-right icons from left to right: Import (+), Reading Stats, Cloud Sync, In-App Feedback, and Settings.',
          },
          {
            id: 'typst-en',
            title: 'Typst-Inspired Justification & Balanced Hyphenation',
            summary:
              'Adopts optimal line-breaking and automatic hyphenation inspired by Typst, keeping academic prose evenly textured while turning figure and citation mentions into interactive links.',
            keyHints: ['Ctrl + ,'],
            image: s('typst-en.webp'),
            imageAlt: 'English technical book rendered with Typst-inspired justification and hyphenation',
            calloutBadge: 'Live Typography',
            calloutText:
              'Inline mentions like Fig. 4.13b and [1][2] become clickable previews automatically while surrounding paragraphs dim softly.',
          },
          {
            id: 'typst-zh',
            title: 'Publication-Grade CJK & Mixed-Script Rhythm',
            summary:
              'Fine-tunes CJK punctuation compression, no-break rules, and Latin-inline spacing. Inherited italic emphasis in Chinese prose maps cleanly to crisp bold weight.',
            keyHints: ['Ctrl + ,'],
            image: s('typst-zh.webp'),
            imageAlt: 'Mixed Chinese and English text rendered in Unified Layout',
            calloutBadge: 'Unified Layout',
            calloutText:
              'Normalize font sizes and spacing in one click, or switch anytime to classic single-column, two-column, or original book styling.',
          },
          {
            id: 'font-by-lang',
            title: 'Separate Font Stacks per Book Language',
            summary:
              'Configure distinct primary and fallback fonts for CJK books, Latin/other books, and monospace code blocks—so multilingual research libraries stay harmonious.',
            keyHints: ['Settings → Typography'],
            image: s('font-settings.webp'),
            imageAlt: 'Typography settings dialog configuring CJK, Latin, and code fonts',
            calloutBadge: 'UI Callout (Settings → Typography)',
            calloutText:
              'CJK Books: Primary (LXGW WenKai GB Screen) + Latin (Literata); Other Languages: Primary (Literata) + CJK fallback; General: Code Font (Fira Code), Size 20 px.',
          },
        ],
      },
      {
        id: 'focus-adhd',
        num: '02',
        kicker: 'DESIGNED FOR ADHD & CLOSE READING',
        title: 'Built for ADHD: Steady Visual Anchors & Keyboard Flow',
        subtitle:
          'Books become structured semantic units rather than rigid pages. Watch the exact same passage respond step-by-step as you highlight, annotate, and split dense prose.',
        steps: [
          {
            id: 'focus-styles',
            title: 'Centered Reading Baseline · Two Focus Styles',
            summary:
              'Short passages start at a steady centered reading line so your eyes never hunt vertically between paragraphs. Choose between Dim Surroundings and Background Highlight.',
            keyHints: ['↑ / ↓', 'Wheel'],
            image: s('focus-dim.webp'),
            imageAlt: 'Focus Mode using Dim Surroundings style',
            calloutBadge: 'Focus Mode Styles',
            calloutText:
              'Use the toggle above to compare Dim Surroundings (default on Android, selectable on desktop) against Background Highlight on the exact same passage.',
            variants: [
              {
                id: 'dim',
                label: 'Style A: Dim Surroundings',
                image: s('focus-dim.webp'),
                imageAlt: 'Focus Mode dimming surrounding inactive paragraphs',
                calloutBadge: 'Dim Surroundings',
                calloutText:
                  'Active passage and its parent headings stay crisp while inactive context recedes to 45% opacity, cutting peripheral visual noise.',
              },
              {
                id: 'highlight',
                label: 'Style B: Background Highlight',
                image: s('focus-highlight.webp'),
                imageAlt: 'Focus Mode highlighting the active paragraph in soft green',
                calloutBadge: 'Background Highlight',
                calloutText:
                  'Frames the active semantic unit in a calm paper-green band, anchoring your eyes immediately.',
              },
            ],
          },
          {
            id: 'keyboard-highlight',
            title: 'Press 1: Instant Paragraph Highlighting',
            summary:
              'Keep both hands on the keyboard. Tap 1 to highlight the active unit at its durable source location—preserved across font resizing, reflow, and WebDAV sync.',
            keyHints: ['1'],
            image: s('action-highlight.webp'),
            imageAlt: 'Pressing 1 highlights the active paragraph in Focus Mode',
            calloutBadge: 'Shortcut: 1',
            calloutText:
              'Press 1 again to toggle off; overlapping highlights merge automatically and can be removed directly from text selection.',
          },
          {
            id: 'keyboard-note',
            title: 'Press 2: Inline Marginal Note Box',
            summary:
              'Tap 2 to pop open a marginal note input right beside the active passage ("Write down your thoughts at this moment"). Notes stay grouped by chapter for instant review.',
            keyHints: ['2'],
            image: s('action-note.webp'),
            imageAlt: 'Pressing 2 opens an inline note composer next to the paragraph',
            calloutBadge: 'UI Callout (Shortcut: 2)',
            calloutText:
              'Placeholder reads "Write down your thoughts at this moment". Notes sit neatly beside the passage without obscuring text.',
          },
          {
            id: 'sentence-split',
            title: 'Press 3: Split Dense Paragraphs by Sentence',
            summary:
              'Facing a 12-line wall of academic prose? Press 3 to insert breathing space between sentences while keeping quotes, brackets, and footnote markers paired.',
            keyHints: ['3'],
            image: s('sentence-split.webp'),
            imageAlt: 'Pressing 3 splits the exact same paragraph into individual sentence lines',
            calloutBadge: 'Shortcut: 3 (Sentence Split)',
            calloutText:
              'Notice the exact same passage now breaks cleanly at sentence boundaries—making dense arguments effortless to parse line by line.',
          },
        ],
      },
      {
        id: 'stem-toolkit',
        num: '03',
        kicker: 'STEM LITERATURE POWERHOUSE',
        title: 'Built for STEM: Formulas, Citations & Interactive Tables',
        subtitle:
          'Technical books shouldn’t force you to squint at blurry formula bitmaps, flip to endnotes, or parse raw numeric tables manually.',
        steps: [
          {
            id: 'formula-latex',
            title: 'Convert Formula Images into Native LaTeX',
            summary:
              'Optional AI layout transcribes text and image-based equations into sharp native math typesetting—with fallback to original images when uncertain and one-click LaTeX copy.',
            keyHints: ['0', 'Ctrl + C'],
            image: s('formula-latex.webp'),
            imageAlt: 'Native LaTeX display math equation (3.22) inside English prose',
            calloutBadge: 'Native Math Typesetting',
            calloutText:
              'Equation (3.22) renders at full vector sharpness matching the surrounding Literata serif typography.',
          },
          {
            id: 'formula-symbols',
            title: 'Press Left Alt: Expand AI Symbol Explanations Inline',
            summary:
              'Forgot what P, P_s, or |P| stand for in Eq. (3.22)? Press Left Alt to reveal concise symbol definitions directly beneath the equation—localized to your target language.',
            keyHints: ['Left Alt'],
            image: s('formula-symbols.webp'),
            imageAlt: 'Formula symbol definitions for G, S, s, P, |P|, Ps expanded below Eq. 3.22',
            calloutBadge: 'Shortcut: Left Alt (Symbol Notes)',
            calloutText:
              'Expands definitions for all 7 variables right under Eq. (3.22) without leaving the page; press Left Alt again to collapse.',
          },
          {
            id: 'footnote-popup',
            title: 'Folded Footnotes in a Context-Aware Margin Popup',
            summary:
              'Keep reading without jumping to the back of the chapter. Press Left Alt or click [1] / [2] to inspect full references in a floating card beside the text.',
            keyHints: ['Left Alt'],
            image: s('footnote-popup.webp'),
            imageAlt: 'Floating footnote popup showing citations [1] and [2] beside the paragraph',
            calloutBadge: 'Margin Footnote Popup',
            calloutText:
              'Popups auto-fit available side margins, keep text selectable/copyable, and dismiss cleanly on click or key toggle.',
          },
          {
            id: 'figure-preview',
            title: 'Auto-Linked Fig. & Table Mentions (Press 0)',
            summary:
              'Even when an ebook lacks hyperlinks, Torto turns references like Fig. 4.13b and Table 1.1 into live previews—press 0 or click to zoom and cycle through referenced figures in order.',
            keyHints: ['0', '← / →', '- / ='],
            image: s('figure-preview.webp'),
            imageAlt: 'Zoomable modal preview of Figure 4.13 triggered from inline text reference',
            calloutBadge: 'Shortcut: 0 (Reference Preview)',
            calloutText:
              'Opens FIGURE 4.13 with its full caption; cycle across multiple references in the active paragraph using Left/Right arrows.',
          },
          {
            id: 'table-text',
            title: 'Recover Image Tables as Selectable Text & Markdown',
            summary:
              'AI layout converts readable image tables into clean, reflowable text tables paired with their captions and notes—ready to copy as Markdown.',
            keyHints: ['Space'],
            image: s('table-text.webp'),
            imageAlt: 'Cleanly typeset TABLE 1.1 with caption and note grouped together',
            calloutBadge: 'Selectable Book Table',
            calloutText:
              'Table header, cells, NOTE, and TABLE 1.1 caption stay grouped as a single navigable semantic unit.',
          },
          {
            id: 'table-chart',
            title: 'Press 4: Morph Data Tables into Charts Instantly',
            summary:
              'Press 4 on suitable numeric tables to toggle between the raw table and an AI-generated bar or line chart, with labels localized to your translation target language.',
            keyHints: ['4'],
            image: s('table-chart.webp'),
            imageAlt: 'Pressing 4 toggles TABLE 1.1 into a grouped color bar chart',
            calloutBadge: 'Shortcut: 4 (Visualize Table)',
            calloutText:
              'The exact same TABLE 1.1 transforms in place into a grouped bar chart comparing print, eBooks, and audio across age cohorts.',
          },
        ],
      },
      {
        id: 'ai-companion',
        num: '04',
        kicker: 'DUAL-MODE AI READING COMPANION',
        title: 'Two Grounded AI Chat Modes with Exact Source Citations',
        subtitle:
          'Discuss complex passages without losing context. Attached illustrations, footnotes, and clickable source links keep every AI answer verifiable.',
        steps: [
          {
            id: 'ai-inline',
            title: 'Passage Mode (Tab): Quick Questions Attached to One Unit',
            summary:
              'Press Tab to open a floating prompt right beside the focused paragraph—automatically sending that passage, its images, and footnotes, with optional web search.',
            keyHints: ['Tab'],
            image: s('ai-inline.webp'),
            imageAlt: 'Floating passage-level AI chat box triggered by Tab',
            calloutBadge: 'UI Callout (Tab Chat)',
            calloutText:
              'Prompt reads "What does this paragraph mean?" alongside the globe toggle for live web search; each unit keeps its own session.',
          },
          {
            id: 'ai-sidebar',
            title: 'Book Sidebar + / Skills + Clickable Source Badges',
            summary:
              'Open a resizable sidebar to query the whole book, paste clipboard images, invoke / skills (/summary, /search, /rewrite, /extract), or @-cite passages. Click any green badge to jump straight back to the source text.',
            keyHints: ['/', '@', 'Ctrl + V'],
            image: s('ai-sidebar.webp'),
            imageAlt: 'Resizable full-book AI chat sidebar with slash skills and citation links',
            calloutBadge: 'UI Callout (Book Chat Sidebar)',
            calloutText:
              'Input: "Ask about this book, type / for skills or @...". Insets highlight the / command palette and clickable green source-jump badges in /summary.',
            insets: [
              {
                image: s('ai-skills.webp'),
                alt: 'Slash skill menu: /summary, /search, /rewrite, /extract',
                label: '/ Skills Menu',
              },
              {
                image: s('ai-citations.webp'),
                alt: '/summary response with thinking duration and clickable green source citation icons',
                label: 'Source Citations',
              },
            ],
          },
        ],
      },
    ],
    stats: {
      id: 'stats',
      num: '05',
      kicker: 'EAT YOUR OWN DOG FOOD',
      title: 'Battle-Tested on Real Books, Tracked Automatically',
      subtitle:
        'Built and refined over half a year of daily technical reading. Idle detection pauses after 5 minutes, keeping weekly charts, per-book logs, and multi-device totals honest.',
      quote: '"I believe in eating your own dog food—I have already finished over a dozen books with Torto." — bobox',
      slides: [
        {
          id: 'week',
          label: 'Weekly View',
          metric: '6h 16m · 7 days · 19 books touched',
          caption: 'Switch across Week, Month, Year, and All-Time timelines with daily bar distributions.',
          image: s('stats-week.webp'),
          imageAlt: 'Weekly reading statistics showing 6 hours 16 minutes and daily bar chart',
          calloutBadge: 'UI Callout (Weekly Stats)',
          calloutText:
            'Tabs: Week / Month / Year / All. Metric cards: Reading Time (6h 16m), Days Read (7), Books Read (19), Finished (1), plus top book card below.',
        },
        {
          id: 'book',
          label: 'Book Archive',
          metric: '100% Finished · 4h 34m · 26 Highlights',
          caption: 'Every title tracks added date, start/finish dates, total time, highlight count, and day-by-day history.',
          image: s('stats-book.webp'),
          imageAlt: 'Per-book detail page showing completion status, highlights, and daily history',
          calloutBadge: 'UI Callout (Per-Book Stats)',
          calloutText:
            'Cards show Total Time (4h 34m), Reading Days (8), Highlights (26), Notes (0), milestone dates, and daily reading log synchronized via WebDAV.',
        },
        {
          id: 'all',
          label: 'All-Time Totals',
          metric: '85h 47m · 55 Days · 82 Books · 12 Finished',
          caption: 'Half a year of real dogfooding across technical monographs, non-fiction, and reference works.',
          image: s('stats-all.webp'),
          imageAlt: 'All-time reading stats showing 85 hours 47 minutes and 12 finished books',
          calloutBadge: 'UI Callout (All-Time Stats)',
          calloutText:
            'All-time dashboard: 85h 47m total reading time across 55 active days, 82 books opened, and 12 books completed.',
        },
      ],
    },
    platforms: {
      id: 'platforms',
      kicker: 'UNIFIED ARCHITECTURE',
      title: 'Desktop & Android, Now Unified in TortoTech/torto',
      subtitle:
        'No split engines anymore. Desktop and Android share the exact same Rust core (app-core + formats + layout + reader), keeping reflow, AI workflows, stats, and WebDAV sync completely aligned.',
      cards: [
        {
          badge: 'Desktop · Windows & macOS',
          title: 'Windows 10/11 & macOS 15+',
          subtitle:
            'Full native Rust rendering via egui, Parley, Vello, and wgpu. Supports Windows Portable ZIP, macOS portable folders (torto-portable-data), and signed in-app auto-updates.',
          highlights: [
            '64-bit Windows MSI installer & zero-install Portable ZIP',
            'macOS Apple Silicon (arm64) & Intel (x86_64) DMG packages',
            'Focus Mode plus classic 1-column, 2-column & vertical scroll views',
          ],
          primaryLabel: 'Download Desktop',
          primaryHref: downloadHref,
          secondaryLabel: 'Torto GitHub Repo',
          secondaryHref: 'https://github.com/TortoTech/torto',
        },
        {
          badge: 'Mobile · Android (Unified Repo)',
          title: 'Android 8.0+ · Rust Core + Compose',
          subtitle:
            'Android has graduated from the legacy torto-app repository directly into TortoTech/torto! Native Kotlin & Jetpack Compose UI powered by the shared Rust core via UniFFI (iOS in development).',
          highlights: [
            'Released in lockstep with desktop in TortoTech/torto Releases',
            'Split signed APKs for ARM64 (arm64-v8a) and x86_64 devices',
            'Focus Mode, sentence splitting, AI layout, translation & WebDAV sync',
          ],
          primaryLabel: 'Download Android APK',
          primaryHref: downloadHref,
          secondaryLabel: 'Android Architecture Docs',
          secondaryHref: 'https://github.com/TortoTech/torto/blob/main/docs/android.md',
        },
      ],
    },
    ecosystem: {
      kicker: 'LOCAL-FIRST ECOSYSTEM',
      title: 'Transparent, Private, and Ready for Your Whole Library',
      subtitle: 'No mandatory cloud accounts, no telemetry, no relay servers—your books and keys remain yours.',
      items: [
        {
          icon: '📚',
          title: '10+ Ebook Formats',
          text: 'Open DRM-free EPUB, MOBI, AZW / AZW3, FB2 / FBZ, CBZ comics, CHM docs, and PDF with duplicate detection.',
        },
        {
          icon: '📄',
          title: 'Local PDF Reflow & Cloud OCR',
          text: 'Text PDFs reflow locally with running-header removal and hyphen joining; scanned PDFs convert cleanly via PaddleOCR or MinerU.',
        },
        {
          icon: '🌐',
          title: 'Bilingual & Expert Glossary Translation',
          text: 'Translate body text and TOC side-by-side or in replacement mode, with per-book terminology glossaries for consistent technical terms.',
        },
        {
          icon: '☁️',
          title: 'Direct Private WebDAV Sync',
          text: '6 built-in presets (cstcloud, Nutstore, InfiniCLOUD, Koofr, Yandex, HiDrive) plus Custom NAS to sync books, progress, notes, stats, and PDF reflow layers.',
        },
        {
          icon: '🤖',
          title: '15+ AI Providers Supported',
          text: 'Connect OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, SiliconFlow, xAI, Groq, Mistral, Moonshot, MiniMax, Z.ai, Ollama, llama.cpp, or custom endpoints.',
        },
        {
          icon: '🔒',
          title: 'Local-First & AGPL-3.0',
          text: 'Books, annotations, and local credentials.json stay on your machine or portable folder; installers carry SHA-256 checksums across GitHub and Gitee.',
        },
      ],
    },
    banner: {
      title: 'Open a Book and Reclaim Your Attention',
      subtitle: 'Download Torto Reader free for Windows 10/11, macOS 15+, and Android 8.0+.',
      ctaPrimary: 'Go to Downloads',
      ctaGitee: 'Gitee Mirror',
    },
    footer: {
      copy: '© {year} Torto Reader · AGPL-3.0-only License',
      docs: 'Documentation',
      releases: 'GitHub Releases',
      gitee: 'Gitee Mirror',
      thanks: 'Credits: LINUX DO',
    },
  };
}
