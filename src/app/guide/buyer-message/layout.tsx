import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '買家詢問訊息產生器｜DUPE 嘟屁：禮貌問賣家、議價不失禮',
  description:
    '不知道怎麼開口問賣家？DUPE 嘟屁買家詢問訊息產生器：招呼、購買意願、具體問題三段式，確認庫存、商品狀況、交貨方式與合併購買議價，一鍵複製貼給賣家。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/buyer-message' },
  openGraph: {
    title: '買家詢問訊息產生器｜DUPE 嘟屁',
    description: '招呼→購買意願→具體問題，禮貌問賣家、議價附退路句，一鍵複製。',
    url: 'https://dupe-one.vercel.app/guide/buyer-message',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

export default function BuyerMessageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
