import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const url = `https://dupe-one.vercel.app/products/${params.id}`;
  return {
    title: '商品詳情｜DUPE 嘟屁 0 抽成拍賣看板',
    description:
      '在 DUPE 嘟屁查看商品詳情：含稅／未稅價、現貨或預購代購保障、發票資訊，直接聯繫實名賣家，成交 0 抽成。',
    alternates: { canonical: url },
    openGraph: {
      title: '商品詳情｜DUPE 嘟屁 0 抽成拍賣看板',
      description:
        '查看商品含稅／未稅價、預購代購保障與發票資訊，直接聯繫實名賣家，成交 0 抽成。',
      url,
      siteName: '嘟屁 (Dupe)',
      locale: 'zh_TW',
      type: 'website',
    },
  };
}

export default function ProductDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
