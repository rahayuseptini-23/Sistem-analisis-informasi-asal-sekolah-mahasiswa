
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Sistem Informasi Asal Sekolah Mahasiswa',
  tagline: 'Dokumentasi Sistem Informasi Asal Sekolah Mahasiswa',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Konfigurasi GitHub Pages
  url: 'https://rahayuseptini-23.github.io',
  baseUrl: '/Sistem-analisis-informasi-asal-sekolah-mahasiswa/',

  organizationName: 'rahayuseptini-23',
  projectName: 'Sistem-analisis-informasi-asal-sekolah-mahasiswa',

  onBrokenLinks: 'throw',

  // Bahasa Indonesia
  i18n: {
    defaultLocale: 'id',
    locales: ['id'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          editUrl:
            'https://github.com/rahayuseptini-23/Sistem-analisis-informasi-asal-sekolah-mahasiswa/tree/main/dokumentasi-asal-sekolah/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/rahayuseptini-23/Sistem-analisis-informasi-asal-sekolah-mahasiswa/tree/main/dokumentasi-asal-sekolah/blog/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Sistem Informasi Asal Sekolah',
      logo: {
        alt: 'Logo Sistem Informasi Asal Sekolah',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Dokumentasi',
        },
        {
          to: '/blog',
          label: 'Blog',
          position: 'left',
        },
        {
          href: 'https://github.com/rahayuseptini-23/Sistem-analisis-informasi-asal-sekolah-mahasiswa',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',
      links: [
        {
          title: 'Dokumentasi',
          items: [
            {
              label: 'Panduan',
              to: '/docs/pendahuluan',
            },
          ],
        },
        {
          title: 'Komunitas',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/rahayuseptini-23/Sistem-analisis-informasi-asal-sekolah-mahasiswa',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Sistem Informasi Asal Sekolah Mahasiswa.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
