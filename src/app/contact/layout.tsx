import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '客服詢問・聯絡 DUPE 嘟屁：意見反映、檢舉與合作洽詢',
  description:
    '聯絡 DUPE 嘟屁平台：意見反映、賣場與刊登問題、預購代購退費申訴、檢舉違規商品與企業合作洽詢，客服信箱 opelwu@muse.ai。',
  alternates: { canonical: 'https://dupe-one.vercel.app/contact' },
  openGraph: {
    title: '客服詢問・聯絡 DUPE 嘟屁：意見反映、檢舉與合作洽詢',
    description:
      '意見反映、刊登問題、退費申訴、檢舉違規商品與合作洽詢，都可以透過聯絡頁面或客服信箱告訴我們。',
    url: 'https://dupe-one.vercel.app/contact',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
