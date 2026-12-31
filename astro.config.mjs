// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages 部署说明：
// - 本仓库是组织主页仓库（tortotech.github.io），站点直接部署在根路径
// - 若迁移到其他仓库/域名，修改 SITE_URL 与 BASE_PATH（或同名环境变量）
const site = process.env.SITE_URL ?? 'https://tortotech.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: {
        'zh-CN': 'Torto 小龟阅读',
        en: 'Torto Reader',
      },
      description:
        'A local-first ebook reader for ADHD and STEM literature on Windows, macOS, Linux, Android, iPhone and iPad.',
      logo: {
        src: './public/images/logo.svg',
        alt: 'Torto',
      },
      favicon: '/images/logo.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
        en: { label: 'English', lang: 'en' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/TortoTech/torto',
        },
      ],
      sidebar: [
        {
          label: '指南',
          translations: { en: 'Guides' },
          items: [
            {
              label: '开始使用',
              translations: { en: 'Get started' },
              slug: 'docs',
            },
            {
              label: '支持的格式与导入方法',
              translations: { en: 'Supported formats and imports' },
              slug: 'guides/formats',
            },
            {
              label: '翻页、排版和主题',
              translations: { en: 'Page turning, layout and themes' },
              slug: 'guides/reading-layout',
            },
            {
              label: '专注模式',
              translations: { en: 'Focus Mode' },
              slug: 'guides/focus-mode',
            },
            {
              label: 'PDF 重排与 OCR',
              translations: { en: 'PDF reflow and OCR' },
              slug: 'guides/ocr-providers',
            },
            {
              label: 'WebDAV 同步',
              translations: { en: 'WebDAV sync' },
              slug: 'guides/cloud-storage',
            },
          ],
        },
      ],
      customCss: ['./src/styles/starlight.css'],
    }),
  ],
});
