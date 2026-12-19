import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '店家介紹產生器｜DUPE 嘟屁：五格填好，買家才敢聯繫你',
  description:
    'DUPE 嘟屁店家介紹產生器：賣什麼、狀況把關、怎麼交貨、聯繫時間、售後約定五格填好，一鍵複製貼進賣場介紹，讓買家聯繫前先安心。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/seller-profile' },
  openGraph: {
    title: '店家介紹產生器｜DUPE 嘟屁',
    description: '賣什麼、狀況把關、交貨、聯繫、售後五格填好，一鍵複製店家介紹。',
    url: 'https://dupe-one.vercel.app/guide/seller-profile',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

export default function SellerProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
