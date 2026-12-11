import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // DUPE 可愛二手市集粉彩色票（舊 muji 深紅系已退役）
        dupe: {
          rose: '#D94F7C', // 主色：柔和玫瑰粉（按鈕、重點）
          roseDark: '#B93A66', // 主色 hover / 深玫瑰
          roseDeep: '#A63A5E', // 深玫瑰文字強調
          blush: '#FDF2F6', // 奶油粉底色
          blushBorder: '#F3DEE7', // 粉嫩邊框
          cream: '#FFF9F6', // 奶油底色
          ink: '#3B2B33', // 暖李子墨色文字
          muted: '#8C7680', // 暖灰紫次要文字
          lavender: '#8B7BC7', // 薰衣草紫
          lavenderSoft: '#EFEAFB', // 薰衣草淡底
          mint: '#2F8F62', // 薄荷綠文字
          mintSoft: '#E4F5EB', // 薄荷淡底
          butter: '#FBE9A7', // 奶油黃
          butterSoft: '#FFF6DB', // 奶油黃淡底
        },
        muji: {
          red: '#D94F7C',
          bg: '#FFF9F6',
          text: '#3B2B33',
          muted: '#8C7680',
          border: '#F3DEE7',
          white: '#FFFFFF',
        },
      },
      boxShadow: {
        // 柔和粉彩陰影，取代生硬的 shadow-sm / shadow-lg
        soft: '0 4px 18px rgba(217, 79, 124, 0.08), 0 1px 4px rgba(59, 43, 51, 0.05)',
        card: '0 14px 36px rgba(180, 110, 140, 0.16), 0 2px 8px rgba(59, 43, 51, 0.06)',
        lift: '0 10px 26px rgba(217, 79, 124, 0.16), 0 2px 6px rgba(59, 43, 51, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};
export default config;
