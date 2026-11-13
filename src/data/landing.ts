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
          'Torto（小龟阅读）是一款轻量原生的跨平台电子书阅读器，专为 ADHD 专注阅读与理工科文献设计，支持按段聚焦、按句拆读、Typst 排版、公式符号说明、表格转图表与随段 AI 伴读。',
      },
      nav: {
        showcase: '功能亮点',
        stats: '阅读统计',
        platforms: '全平台',
        docs: '使用文档',
        download: '立即下载',
        langSwitch: 'English',
      },
      hero: {
        badge: '开源免费 · Windows · macOS · Android',
        titlePrefix: '为 ADHD 与理工科文献而生的',
        titleHighlight: '原生电子书阅读器',
        lead:
          '不套壳浏览器，视线不再乱跳。用舒适的 Typst 排版与按段聚焦稳住注意力，让公式推导、图表对照、文内脚注和 AI 伴读都触手可及。',
        ctaPrimary: '免费下载',
        ctaSecondary: '浏览功能演示',
        ctaDocs: '使用文档',
        bannerAlt: 'Torto 小龟阅读器插画横幅',
        bannerCaption: '把长段拆短，把公式看清，把每一本书真正读完',
        pills: [
          '原生极速 · 低内存',
          '按段聚焦 · 按句拆读',
          '公式符号说明 · 表格转图表',
          '双模 AI 伴读 · 多端同步',
        ],
        scrollCue: '向下滚动查看实机演示',
      },
      ui: {
        zoomHint: '点击放大',
        closeLightbox: '关闭预览',
        stepOf: '步骤',
      },
      chapters: [
        {
          id: 'showcase',
          num: '01',
          kicker: 'SPEED & TYPOGRAPHY',
          title: '打开即读：轻快性能与舒适排版',
          subtitle:
            '原生引擎打造，百本藏书与大部头专著秒开；内置 Typst 排版算法，中英文都能呈现印刷级版面。',
          steps: [
            {
              id: 'native-shelf',
              title: '清爽本地书架，百本藏书秒开',
              summary:
                '直观展示封面、阅读进度与完读标记，支持全库搜索与方向键选书，不占内存。',
              keyHints: ['↑ ↓', 'Enter', 'Ctrl + O'],
              image: s('shelf-library.webp'),
              imageAlt: 'Torto 本地封面书架界面',
              calloutBadge: '本地书架',
              calloutText: '顶栏集成本地搜索、导入、阅读统计与云同步入口。',
            },
            {
              id: 'typst-en',
              title: 'Typst 排版算法，英文断词匀称自然',
              summary:
                '采用全局断行优化与英文自动连字符（Hyphenation），消除单词间距忽大忽小的割裂感。',
              keyHints: ['Ctrl + ,'],
              image: s('typst-en.webp'),
              imageAlt: '英文书籍的 Typst 两端对齐与断词排版效果',
              calloutBadge: '英文排版',
              calloutText: '行宽与词距均匀舒适，文内图表与文献编号自动变为可点击链接。',
            },
            {
              id: 'typst-zh',
              title: '中文标点挤压与中西混排优化',
              summary:
                '精细处理中文避头尾、标点挤压与中西文混排间距，一键统一全书字号与行距。',
              keyHints: ['Ctrl + ,'],
              image: s('typst-zh.webp'),
              imageAlt: '中英文混排阅读效果',
              calloutBadge: '中文混排',
              calloutText: '中文语境下的斜体强调自动转为醒目粗体，久读不累眼。',
            },
            {
              id: 'font-by-lang',
              title: '中英文书籍分别设置专属字体',
              summary:
                '可为中文书、外文书和代码块分别指定最搭的字体组合，看不同语种无需反复手动切换。',
              keyHints: ['设置 → 排版'],
              image: s('font-settings.webp'),
              imageAlt: '按语种分别配置主字体、混排字体与代码字体',
              calloutBadge: '分语种字体',
              calloutText: '例如中文书用「霞鹜文楷 + Literata」，英文书直接用 Literata。',
            },
          ],
        },
        {
          id: 'focus-adhd',
          num: '02',
          kicker: 'FOCUS MODE FOR ADHD',
          title: '专为 ADHD 设计：按段聚焦，全键盘不离手',
          subtitle:
            '每次只聚焦一个自然段落，视线固定在屏幕舒适区；高亮、批注、拆句只需按一下数字键。',
          steps: [
            {
              id: 'focus-styles',
              title: '视线居中锚定，两种聚焦样式可选',
              summary:
                '上下键逐段推进，彻底告别翻页后重找起读行的困扰；支持「淡化周边」与「背景高亮」两种样式。',
              keyHints: ['↑ / ↓', '滚轮'],
              image: s('focus-dim.webp'),
              imageAlt: '专注模式：淡化周边段落聚焦当前段',
              calloutBadge: '聚焦样式',
              calloutText: '点击上方按钮可切换对比「淡化周边」与「背景高亮」效果。',
              variants: [
                {
                  id: 'dim',
                  label: '淡化周边',
                  image: s('focus-dim.webp'),
                  imageAlt: '专注模式：淡化周边非激活段落',
                  calloutBadge: '淡化周边',
                  calloutText: '当前段落与小节标题保持清晰，其余段落柔化退后。',
                },
                {
                  id: 'highlight',
                  label: '背景高亮',
                  image: s('focus-highlight.webp'),
                  imageAlt: '专注模式：浅绿背景高亮当前段落',
                  calloutBadge: '背景高亮',
                  calloutText: '用温和浅绿底色框出当前段落，视线落点一目了然。',
                },
              ],
            },
            {
              id: 'keyboard-highlight',
              title: '按 1：随手高亮当前段',
              summary:
                '不用拖鼠标选中文字，读到重点直接按 1 即可高亮整段，再按一次取消。',
              keyHints: ['1'],
              image: s('action-highlight.webp'),
              imageAlt: '按下 1 快速高亮当前阅读段落',
              calloutBadge: '快捷键 1',
              calloutText: '即使后续调整字号或跨设备同步，高亮依然精准贴合原文。',
            },
            {
              id: 'keyboard-note',
              title: '按 2：原地写下随段批注',
              summary:
                '在当前段落旁直接弹出批注框，写完回车即收起，阅读心流不被打断。',
              keyHints: ['2'],
              image: s('action-note.webp'),
              imageAlt: '按下 2 在段落右侧唤起批注输入框',
              calloutBadge: '快捷键 2',
              calloutText: '批注紧贴正文右侧展开，可随时在批注侧栏集中回顾。',
            },
            {
              id: 'sentence-split',
              title: '按 3：长难段一键按句拆开',
              summary:
                '遇到密密麻麻的十几行长段落，按 3 立即按句拆成清爽短行，逐句精读毫无压力。',
              keyHints: ['3'],
              image: s('sentence-split.webp'),
              imageAlt: '按下 3 将密集长段落按句拆分成清晰短句',
              calloutBadge: '快捷键 3',
              calloutText: '与上一步为同一段正文，按句拆开后双引号与标点依然成对保留。',
            },
          ],
        },
        {
          id: 'stem-toolkit',
          num: '03',
          kicker: 'STEM READING TOOLKIT',
          title: '看理工科书利器：公式、脚注、图表一按即达',
          subtitle:
            '告别糊成一团的图片公式、前后翻找图注与干巴巴的数字表。',
          steps: [
            {
              id: 'formula-latex',
              title: '模糊公式图重绘为清晰 LaTeX',
              summary:
                '自动将书中的文字或图片公式转换为高清数学排版，支持放大预览与一键复制 LaTeX 源码。',
              keyHints: ['0', 'Ctrl + C'],
              image: s('formula-latex.webp'),
              imageAlt: '原生渲染的 LaTeX 数学公式 (3.22)',
              calloutBadge: '高清公式',
              calloutText: '若遇到无法识别的特殊图形，会自动保留原书图片不丢内容。',
            },
            {
              id: 'formula-symbols',
              title: '按左 Alt：公式下方直接看符号含义',
              summary:
                '读到复杂公式忘了某个字母代表什么？按左 Alt 立即在公式下方展开各变量释义，不用往前翻书。',
              keyHints: ['左 Alt'],
              image: s('formula-symbols.webp'),
              imageAlt: '在公式下方展开各变量符号含义说明',
              calloutBadge: '符号说明',
              calloutText: '原地列出公式中 7 个符号的定义，再按一次左 Alt 收起。',
            },
            {
              id: 'footnote-popup',
              title: '文内脚注页边弹出，即看即关',
              summary:
                '正文里的 [1]、[2] 注释无需跳到章末。按左 Alt 或点击角标即可在页边浮窗查看完整引文。',
              keyHints: ['左 Alt'],
              image: s('footnote-popup.webp'),
              imageAlt: '右侧浮窗预览学术文献脚注',
              calloutBadge: '页边脚注',
              calloutText: '浮窗自动对齐当前段落，不打断正文阅读位置。',
            },
            {
              id: 'figure-preview',
              title: '按 0：自动关联预览正文提到的图表',
              summary:
                '哪怕原书没做链接，也能自动识别 Fig. 4.13b、Table 1.1 等编号，按 0 原位弹出高清大图与图注。',
              keyHints: ['0', '← / →', '- / ='],
              image: s('figure-preview.webp'),
              imageAlt: '点击 Fig. 4.13b 弹出带完整图注的高清预览框',
              calloutBadge: '图表预览',
              calloutText: '支持滚轮缩放，方向键可切换当前段提到的多张图表。',
            },
            {
              id: 'table-text',
              title: '图片表格转文字，一键复制 Markdown',
              summary:
                '将死板的图片表转为可选中、可随字号重排的文字表格，方便直接复制为 Markdown 贴进笔记。',
              keyHints: ['Space'],
              image: s('table-text.webp'),
              imageAlt: '重排后的 TABLE 1.1 学术统计表格',
              calloutBadge: '文字表格',
              calloutText: '表题、表格与表注合并为同一阅读单元，不被翻页截断。',
            },
            {
              id: 'table-chart',
              title: '按 4：数据表一键变成可视化图表',
              summary:
                '面对枯燥的多列数字表，按 4 直接转为直观的柱状图或折线图，再按一次切回原表。',
              keyHints: ['4'],
              image: s('table-chart.webp'),
              imageAlt: '按下 4 将 TABLE 1.1 切换为分组柱状图',
              calloutBadge: '快捷键 4',
              calloutText: '同一张 TABLE 1.1 原地切换为彩色分组柱状图，趋势一目了然。',
            },
          ],
        },
        {
          id: 'ai-companion',
          num: '04',
          kicker: 'AI READING COMPANION',
          title: '紧扣原文的双模 AI 伴读：问得准、跳得回',
          subtitle:
            '不用来回复制粘贴。无论随段快问还是全书总结，AI 回答都附带可点击的原文出处。',
          steps: [
            {
              id: 'ai-inline',
              title: '按 Tab：随段提问，自动带上上下文',
              summary:
                '在当前段落旁呼出轻量提问框，自动附带该段文字、插图与脚注，还可一键开启联网搜索。',
              keyHints: ['Tab'],
              image: s('ai-inline.webp'),
              imageAlt: '按下 Tab 在当前段落旁打开随段 AI 提问框',
              calloutBadge: '随段提问',
              calloutText: '每个段落独立保存对话记录，互不串味。',
            },
            {
              id: 'ai-sidebar',
              title: '全书侧边栏：/ 快捷技能与原文溯源跳转',
              summary:
                '支持全书问答与粘贴截图提问；输入 / 调用章节总结、全书检索等技能，点击回答中的绿色角标直接跳回原文段落。',
              keyHints: ['/', '@', 'Ctrl + V'],
              image: s('ai-sidebar.webp'),
              imageAlt: '全书 AI 侧边栏，支持斜杠技能与原文溯源角标',
              calloutBadge: '全书侧栏',
              calloutText: '右下角浮卡展示 / 技能菜单与可点击跳回原文的绿色引用角标。',
              insets: [
                {
                  image: s('ai-skills.webp'),
                  alt: '/summary、/search、/rewrite、/extract 阅读技能菜单',
                  label: '/ 技能菜单',
                },
                {
                  image: s('ai-citations.webp'),
                  alt: '带绿色原文跳转角标的 /summary 总结回答',
                  label: '原文跳转角标',
                },
              ],
            },
          ],
        },
      ],
      stats: {
        id: 'stats',
        num: '05',
        kicker: 'READING STATISTICS',
        title: '记录每一分专注：我用它读完了 10 多本书',
        subtitle:
          '五分钟无操作自动暂停计时，真实记录你的每日阅读时长、每本书的完读历程与累计里程碑。',
        quote: '“我信奉名言 Eat your own dog food，用这个阅读器已经看完 10 多本书了。” —— 作者 bobox',
        slides: [
          {
            id: 'week',
            label: '周统计',
            metric: '6h 16m · 本周 7 天 · 19 本书',
            caption: '按周 / 月 / 年 / 总查看每日专注时长分布。',
            image: s('stats-week.webp'),
            imageAlt: 'Torto 周阅读统计界面',
            calloutBadge: '周视图',
            calloutText: '点击任意柱状或底部书籍卡片，即可查看单书详细记录。',
          },
          {
            id: 'book',
            label: '单书档案',
            metric: '《以日为鉴》· 100% 读完 · 4h 34m',
            caption: '记录入库、开读、读完日期与每日阅读明细。',
            image: s('stats-book.webp'),
            imageAlt: '单书阅读统计详情页',
            calloutBadge: '单书详情',
            calloutText: '阅读时长与完读状态可通过 WebDAV 在电脑与手机间自动同步。',
          },
          {
            id: 'all',
            label: '累计总览',
            metric: '85h 47m · 55 天 · 读完 12 本',
            caption: '半年日常深度阅读沉淀下来的真实统计。',
            image: s('stats-all.webp'),
            imageAlt: '累计阅读统计总览',
            calloutBadge: '累计总榜',
            calloutText: '直观展示每本书投入的时间占比。',
          },
        ],
      },
      platforms: {
        id: 'platforms',
        kicker: 'CROSS-PLATFORM',
        title: '电脑精读，手机续读',
        subtitle:
          '支持 Windows、macOS 与 Android，阅读进度、高亮批注、PDF 重排与阅读统计可在多设备间无缝同步。',
        cards: [
          {
            badge: '桌面端',
            title: 'Windows & macOS',
            subtitle:
              '提供安装包与免安装便携版，支持专注模式、经典单双栏视图与全键盘自定义快捷键。',
            highlights: [
              'Windows 10 / 11（64 位安装版与免安装便携版）',
              'macOS 15+（Apple M 系列与 Intel 芯片）',
              '支持应用内一键检查更新',
            ],
            primaryLabel: '下载桌面版',
            primaryHref: downloadHref,
            secondaryLabel: 'GitHub 仓库',
            secondaryHref: 'https://github.com/TortoTech/torto',
          },
          {
            badge: '移动端',
            title: 'Android 手机与平板',
            subtitle:
              '与桌面端同步发版，完整支持专注模式、按句分段、双语翻译、AI 伴读与 WebDAV 云同步（iOS 版开发中）。',
            highlights: [
              '支持 Android 8.0 及以上设备',
              '上下滑动逐段推进，点按快速聚焦段落',
              '桌面端处理好的 PDF 重排与批注在手机上直接续读',
            ],
            primaryLabel: '下载 Android 版',
            primaryHref: downloadHref,
            secondaryLabel: '查看使用文档',
            secondaryHref: docsHref,
          },
        ],
      },
      ecosystem: {
        kicker: 'MORE FEATURES',
        title: '开箱即用，数据完全归你所有',
        subtitle: '没有强制注册、没有阅读追踪、没有中心服务器中转。',
        items: [
          {
            icon: '📚',
            title: '主流格式全兼容',
            text: '直接打开 EPUB、MOBI、AZW / AZW3、FB2、CBZ 漫画、CHM 与 PDF。',
          },
          {
            icon: '📄',
            title: 'PDF 重排与扫描 OCR',
            text: '文字版 PDF 本地直接去页眉页脚重排；扫描版 PDF 可接入 PaddleOCR 或 MinerU 转文字精读。',
          },
          {
            icon: '🌐',
            title: '双语对照与术语表',
            text: '支持全文与目录双语翻译，自动按书整理专有名词术语表，保证全书译名统一。',
          },
          {
            icon: '☁️',
            title: '私有网盘直连同步',
            text: '内置中国科技云（20GB 免费高速）、坚果云、InfiniCLOUD 等预设，也支持自建 NAS WebDAV。',
          },
          {
            icon: '🤖',
            title: '自由接入主流 AI',
            text: '支持填入你自己的 DeepSeek、OpenAI、Claude、Gemini、硅基流动或本地 Ollama 接口。',
          },
          {
            icon: '🔒',
            title: '纯本地隐私安全',
            text: '所有电子书、笔记与接口密钥仅保存在你的设备本地，绝不上传第三方中转。',
          },
        ],
      },
      banner: {
        title: '打开一本书，把注意力还给文字本身',
        subtitle: '免费下载 Torto 小龟阅读，支持 Windows、macOS 与 Android。',
        ctaPrimary: '前往下载',
        ctaGitee: 'Gitee 国内镜像',
      },
      footer: {
        copy: '© {year} Torto 小龟阅读 · AGPL-3.0 开源',
        docs: '使用文档',
        releases: 'GitHub Releases',
        gitee: 'Gitee 镜像',
        thanks: '鸣谢 LINUX DO',
      },
    };
  }

  return {
    meta: {
      title: 'Torto Reader — A Native Ebook Reader for ADHD & STEM Literature',
      description:
        'Torto is a fast, native ebook reader for Windows, macOS, and Android—built for ADHD focus and STEM literature with paragraph focus, sentence splitting, Typst typography, LaTeX formula notes, table charts, and grounded AI chat.',
    },
    nav: {
      showcase: 'Features',
      stats: 'Stats',
      platforms: 'Platforms',
      docs: 'Docs',
      download: 'Download',
      langSwitch: '简体中文',
    },
    hero: {
      badge: 'Free & Open Source · Windows · macOS · Android',
      titlePrefix: 'A Native Ebook Reader Built for ',
      titleHighlight: 'ADHD & STEM Reading',
      lead:
        'No browser bloat, no jumping eye lines. Anchor your attention one paragraph at a time with Typst-grade typography, inline formula symbol notes, instant table charts, and source-cited AI chat.',
      ctaPrimary: 'Download Free',
      ctaSecondary: 'See How It Works',
      ctaDocs: 'Documentation',
      bannerAlt: 'Torto Reader illustrated banner',
      bannerCaption: 'Split dense paragraphs, read crisp formulas, and actually finish your books',
      pills: [
        'Native & Lightweight',
        'Focus Mode · Sentence Split',
        'Formula Notes · Table Charts',
        'Grounded AI · WebDAV Sync',
      ],
      scrollCue: 'Scroll to explore the reading workflow',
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
        kicker: 'SPEED & TYPOGRAPHY',
        title: 'Instant & Composed: Native Speed Meets Typst Typography',
        subtitle:
          'Opens large technical libraries instantly with minimal memory, pairing English and CJK books with print-quality linebreaking.',
        steps: [
          {
            id: 'native-shelf',
            title: 'Clean Local Bookshelf that Opens Instantly',
            summary:
              'Browse covers with reading progress, completion badges, and instant search—navigable entirely with arrow keys.',
            keyHints: ['↑ ↓', 'Enter', 'Ctrl + O'],
            image: s('shelf-library.webp'),
            imageAlt: 'Torto local cover bookshelf with 105 books',
            calloutBadge: 'UI Note (Shelf)',
            calloutText:
              'Top bar: Search ("Search across 105 books") on the left; Import (+), Stats, Cloud Sync, Feedback, and Settings on the right.',
          },
          {
            id: 'typst-en',
            title: 'Typst Linebreaking & Balanced Hyphenation',
            summary:
              'Uses paragraph-wide line optimization and automatic hyphenation so academic prose stays evenly spaced.',
            keyHints: ['Ctrl + ,'],
            image: s('typst-en.webp'),
            imageAlt: 'English technical book rendered with Typst justification and hyphenation',
            calloutBadge: 'English Typography',
            calloutText:
              'Inline mentions like Fig. 4.13b and [1][2] automatically become clickable previews.',
          },
          {
            id: 'typst-zh',
            title: 'Refined CJK & Mixed-Script Rhythm',
            summary:
              'Handles CJK punctuation compression and Latin spacing cleanly, with one-click unified spacing across books.',
            keyHints: ['Ctrl + ,'],
            image: s('typst-zh.webp'),
            imageAlt: 'Mixed Chinese and English text in Unified Layout',
            calloutBadge: 'Unified Layout',
            calloutText:
              'Standardizes font size and line spacing in one click, or switches back to classic 1/2-column views anytime.',
          },
          {
            id: 'font-by-lang',
            title: 'Separate Fonts for CJK, Latin & Code',
            summary:
              'Assign distinct fonts for CJK books, English/other books, and code blocks without switching manually.',
            keyHints: ['Settings → Typography'],
            image: s('font-settings.webp'),
            imageAlt: 'Typography settings configuring CJK, Latin, and code fonts',
            calloutBadge: 'UI Note (Typography)',
            calloutText:
              'Dialog shows separate font pickers for CJK Books (LXGW WenKai + Literata), Other Languages (Literata), and Code (Fira Code).',
          },
        ],
      },
      {
        id: 'focus-adhd',
        num: '02',
        kicker: 'FOCUS MODE FOR ADHD',
        title: 'Built for ADHD: One Paragraph at a Time, Hands on Keyboard',
        subtitle:
          'Keep your gaze anchored at a steady center line while highlighting, annotating, or splitting dense paragraphs with single keys.',
        steps: [
          {
            id: 'focus-styles',
            title: 'Steady Reading Line · Two Focus Styles',
            summary:
              'Step through paragraphs with Up/Down arrows without hunting for the next line. Switch between Dim Surroundings and Background Highlight.',
            keyHints: ['↑ / ↓', 'Wheel'],
            image: s('focus-dim.webp'),
            imageAlt: 'Focus Mode using Dim Surroundings style',
            calloutBadge: 'Focus Styles',
            calloutText:
              'Use the buttons above to compare Dim Surroundings and Background Highlight on the same passage.',
            variants: [
              {
                id: 'dim',
                label: 'Dim Surroundings',
                image: s('focus-dim.webp'),
                imageAlt: 'Focus Mode dimming surrounding inactive paragraphs',
                calloutBadge: 'Dim Surroundings',
                calloutText:
                  'Active paragraph and section heading stay sharp while surrounding text fades softly.',
              },
              {
                id: 'highlight',
                label: 'Background Highlight',
                image: s('focus-highlight.webp'),
                imageAlt: 'Focus Mode highlighting the active paragraph in soft green',
                calloutBadge: 'Background Highlight',
                calloutText:
                  'Frames the active paragraph in a calm green band.',
              },
            ],
          },
          {
            id: 'keyboard-highlight',
            title: 'Press 1: Instant Paragraph Highlight',
            summary:
              'No mouse dragging needed. Tap 1 to highlight the active paragraph immediately; tap 1 again to remove.',
            keyHints: ['1'],
            image: s('action-highlight.webp'),
            imageAlt: 'Pressing 1 highlights the active paragraph',
            calloutBadge: 'Shortcut: 1',
            calloutText:
              'Highlights stay anchored to the exact passage across font changes and multi-device sync.',
          },
          {
            id: 'keyboard-note',
            title: 'Press 2: Write a Margin Note in Place',
            summary:
              'Tap 2 to open a note box right beside the paragraph, type your thought, and press Enter to keep reading.',
            keyHints: ['2'],
            image: s('action-note.webp'),
            imageAlt: 'Pressing 2 opens an inline note input beside the paragraph',
            calloutBadge: 'UI Note (Shortcut: 2)',
            calloutText:
              'Right-hand input reads "Write down your thoughts at this moment" without covering the book text.',
          },
          {
            id: 'sentence-split',
            title: 'Press 3: Split Long Paragraphs into Sentences',
            summary:
              'Facing a wall of academic text? Press 3 to break the paragraph into individual sentence lines instantly.',
            keyHints: ['3'],
            image: s('sentence-split.webp'),
            imageAlt: 'Pressing 3 splits a dense paragraph into individual sentence lines',
            calloutBadge: 'Shortcut: 3',
            calloutText:
              'Same passage as above, now split cleanly at sentence boundaries with quotation marks kept intact.',
          },
        ],
      },
      {
        id: 'stem-toolkit',
        num: '03',
        kicker: 'STEM READING TOOLKIT',
        title: 'Built for STEM: Formulas, Footnotes & Interactive Tables',
        subtitle:
          'Stop squinting at blurry equation images, flipping to endnotes, or parsing dense numeric tables by hand.',
        steps: [
          {
            id: 'formula-latex',
            title: 'Turn Blurry Formula Images into Crisp LaTeX',
            summary:
              'Converts text and image equations into sharp vector math typesetting with one-click LaTeX source copy.',
            keyHints: ['0', 'Ctrl + C'],
            image: s('formula-latex.webp'),
            imageAlt: 'Native LaTeX display equation (3.22)',
            calloutBadge: 'LaTeX Math',
            calloutText:
              'Automatically falls back to the original image if an expression is ambiguous.',
          },
          {
            id: 'formula-symbols',
            title: 'Press Left Alt: Expand Formula Symbol Definitions',
            summary:
              'Forgot what a variable means in Eq. (3.22)? Press Left Alt to reveal concise symbol definitions right below the formula.',
            keyHints: ['Left Alt'],
            image: s('formula-symbols.webp'),
            imageAlt: 'Symbol definitions expanded directly beneath Equation 3.22',
            calloutBadge: 'Shortcut: Left Alt',
            calloutText:
              'Lists definitions for all 7 variables (G, S, s, P, |P|, Ps) below Eq. (3.22); press Left Alt again to hide.',
          },
          {
            id: 'footnote-popup',
            title: 'Read Footnotes in a Margin Popup',
            summary:
              'Press Left Alt or click [1] / [2] to view citations in a side popup without losing your place in the chapter.',
            keyHints: ['Left Alt'],
            image: s('footnote-popup.webp'),
            imageAlt: 'Floating footnote popup showing citations [1] and [2]',
            calloutBadge: 'Margin Footnotes',
            calloutText:
              'Popups align beside the active paragraph and close with a key press or click.',
          },
          {
            id: 'figure-preview',
            title: 'Press 0: Preview Referenced Figures & Tables in Place',
            summary:
              'Automatically links mentions like Fig. 4.13b and Table 1.1—press 0 or click to open a zoomable preview with full captions.',
            keyHints: ['0', '← / →', '- / ='],
            image: s('figure-preview.webp'),
            imageAlt: 'Zoomable preview of Figure 4.13 triggered from text mention',
            calloutBadge: 'Shortcut: 0',
            calloutText:
              'Use Left/Right arrows to cycle through multiple figures referenced in the same paragraph.',
          },
          {
            id: 'table-text',
            title: 'Convert Image Tables to Text & Markdown',
            summary:
              'Turns static image tables into selectable, reflowable text tables that copy cleanly as Markdown.',
            keyHints: ['Space'],
            image: s('table-text.webp'),
            imageAlt: 'Reflowable TABLE 1.1 with caption and note',
            calloutBadge: 'Reflowable Table',
            calloutText:
              'Keeps table title, rows, and notes grouped together on one screen.',
          },
          {
            id: 'table-chart',
            title: 'Press 4: Flip Data Tables into Visual Charts',
            summary:
              'Press 4 on numeric tables to toggle between raw numbers and an interactive bar or line chart.',
            keyHints: ['4'],
            image: s('table-chart.webp'),
            imageAlt: 'Pressing 4 converts TABLE 1.1 into a grouped bar chart',
            calloutBadge: 'Shortcut: 4',
            calloutText:
              'TABLE 1.1 transforms in place into a grouped bar chart comparing age groups.',
          },
        ],
      },
      {
        id: 'ai-companion',
        num: '04',
        kicker: 'AI READING COMPANION',
        title: 'Two Grounded AI Chat Modes with Clickable Citations',
        subtitle:
          'Ask quick questions beside a paragraph or explore the whole book in a sidebar—with clickable links back to the source text.',
        steps: [
          {
            id: 'ai-inline',
            title: 'Press Tab: Quick Question Beside the Paragraph',
            summary:
              'Opens a compact prompt attached to the current passage, its images, and footnotes—with optional web search.',
            keyHints: ['Tab'],
            image: s('ai-inline.webp'),
            imageAlt: 'Floating passage AI chat box triggered by Tab',
            calloutBadge: 'UI Note (Tab Chat)',
            calloutText:
              'Prompt asks "What does this paragraph mean?" with a globe icon to toggle web search.',
          },
          {
            id: 'ai-sidebar',
            title: 'Book Sidebar: / Skills & Clickable Source Jumps',
            summary:
              'Use the sidebar for full-book Q&A, clipboard image questions, and / commands (/summary, /search, /rewrite, /extract). Click any green badge to jump to that passage.',
            keyHints: ['/', '@', 'Ctrl + V'],
            image: s('ai-sidebar.webp'),
            imageAlt: 'Full-book AI chat sidebar with slash skills and citation badges',
            calloutBadge: 'UI Note (Sidebar)',
            calloutText:
              'Insets show the / command menu and clickable green source-jump badges inside a /summary answer.',
            insets: [
              {
                image: s('ai-skills.webp'),
                alt: 'Slash skill menu: /summary, /search, /rewrite, /extract',
                label: '/ Skills Menu',
              },
              {
                image: s('ai-citations.webp'),
                alt: '/summary response with clickable green source citation badges',
                label: 'Source Badges',
              },
            ],
          },
        ],
      },
    ],
    stats: {
      id: 'stats',
      num: '05',
      kicker: 'READING STATISTICS',
      title: 'Track Every Focused Minute Across Your Library',
      subtitle:
        'Automatically pauses after 5 minutes of inactivity, logging your daily reading time, finished books, and long-term milestones.',
      quote: '"I believe in eating your own dog food—I have already finished over a dozen books with Torto." — bobox',
      slides: [
        {
          id: 'week',
          label: 'Weekly View',
          metric: '6h 16m · 7 Days · 19 Books',
          caption: 'Switch between Week, Month, Year, and All-Time bar charts.',
          image: s('stats-week.webp'),
          imageAlt: 'Weekly reading statistics showing 6h 16m and daily bar chart',
          calloutBadge: 'UI Note (Weekly)',
          calloutText:
            'Shows Reading Time (6h 16m), Days Read (7), Books Read (19), and Finished (1) with daily breakdown.',
        },
        {
          id: 'book',
          label: 'Book Details',
          metric: '100% Finished · 4h 34m · 26 Highlights',
          caption: 'Tracks start/finish dates, total time, highlights, and daily logs per book.',
          image: s('stats-book.webp'),
          imageAlt: 'Single-book reading statistics and daily log',
          calloutBadge: 'UI Note (Book Log)',
          calloutText:
            'Displays Total Time (4h 34m), Reading Days (8), Highlights (26), milestone dates, and daily sessions.',
        },
        {
          id: 'all',
          label: 'All-Time Totals',
          metric: '85h 47m · 55 Days · 12 Finished',
          caption: 'Half a year of daily reading tracked across 82 books.',
          image: s('stats-all.webp'),
          imageAlt: 'All-time reading stats showing 85h 47m and 12 finished books',
          calloutBadge: 'UI Note (All-Time)',
          calloutText:
            'All-time totals: 85h 47m across 55 reading days, 82 books opened, and 12 finished.',
        },
      ],
    },
    platforms: {
      id: 'platforms',
      kicker: 'CROSS-PLATFORM',
      title: 'Read Deeply on Desktop, Continue on Mobile',
      subtitle:
        'Available for Windows, macOS, and Android—keep your books, progress, highlights, PDF reflows, and reading stats in sync via WebDAV.',
      cards: [
        {
          badge: 'Desktop',
          title: 'Windows & macOS',
          subtitle:
            'Available as standard installers or portable builds, with Focus Mode, classic 1/2-column layouts, and customizable shortcuts.',
          highlights: [
            'Windows 10 / 11 (64-bit MSI installer & Portable ZIP)',
            'macOS 15+ (Apple Silicon & Intel DMGs)',
            'One-click in-app update checks',
          ],
          primaryLabel: 'Download Desktop',
          primaryHref: downloadHref,
          secondaryLabel: 'GitHub Repository',
          secondaryHref: 'https://github.com/TortoTech/torto',
        },
        {
          badge: 'Mobile',
          title: 'Android Phones & Tablets',
          subtitle:
            'Supports Focus Mode, sentence splitting, bilingual translation, AI companion, and WebDAV cloud sync (iOS in development).',
          highlights: [
            'Requires Android 8.0 or later',
            'Swipe vertically by paragraph or tap any passage to focus',
            'Seamlessly continues PDF reflows and notes from desktop',
          ],
          primaryLabel: 'Download Android APK',
          primaryHref: downloadHref,
          secondaryLabel: 'Read Documentation',
          secondaryHref: docsHref,
        },
      ],
    },
    ecosystem: {
      kicker: 'MORE FEATURES',
      title: 'Ready for Your Library, Private by Design',
      subtitle: 'No mandatory accounts, no tracking, and no relay servers.',
      items: [
        {
          icon: '📚',
          title: 'All Major Formats',
          text: 'Open DRM-free EPUB, MOBI, AZW / AZW3, FB2, CBZ comics, CHM, and PDF files.',
        },
        {
          icon: '📄',
          title: 'PDF Reflow & Cloud OCR',
          text: 'Text PDFs reflow locally with header/footer removal; scanned PDFs convert via PaddleOCR or MinerU.',
        },
        {
          icon: '🌐',
          title: 'Bilingual Translation & Glossary',
          text: 'Side-by-side translation for body text and TOC with per-book terminology glossaries.',
        },
        {
          icon: '☁️',
          title: 'Private WebDAV Sync',
          text: 'Built-in presets for cstcloud (20GB free), Nutstore, InfiniCLOUD, Koofr, Yandex, HiDrive, or custom NAS.',
        },
        {
          icon: '🤖',
          title: 'Bring Your Own AI Key',
          text: 'Connect OpenAI, Anthropic, Gemini, DeepSeek, OpenRouter, SiliconFlow, or local Ollama / llama.cpp.',
        },
        {
          icon: '🔒',
          title: '100% Local-First',
          text: 'Your books, notes, and API keys stay on your own devices—never uploaded to any Torto server.',
        },
      ],
    },
    banner: {
      title: 'Open a Book and Reclaim Your Attention',
      subtitle: 'Download Torto Reader free for Windows, macOS, and Android.',
      ctaPrimary: 'Download Now',
      ctaGitee: 'Gitee Mirror',
    },
    footer: {
      copy: '© {year} Torto Reader · AGPL-3.0 Open Source',
      docs: 'Documentation',
      releases: 'GitHub Releases',
      gitee: 'Gitee Mirror',
      thanks: 'Credits: LINUX DO',
    },
  };
}
