import type { Metadata } from 'next';
import Link from 'next/link';
import FeeCalculator from '@/components/FeeCalculator';

export const metadata: Metadata = {
  title: 'DUPE 嘟屁 0 抽成試算器：賣多少就拿多少',
  description:
    'DUPE 嘟屁成交抽成 0%，輸入賣價馬上算出賣家實拿金額。免費刊登、沒有官方金流綁定，賣多少就拿多少。',
  alternates: { canonical: 'https://dupe-one.vercel.app/fee-calculator' },
  openGraph: {
    title: 'DUPE 嘟屁 0 抽成試算器：賣多少就拿多少',
    description:
      '成交抽成 0%，輸入賣價馬上算出賣家實拿金額。免費刊登，賣多少就拿多少。',
    url: 'https://dupe-one.vercel.app/fee-calculator',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const EXAMPLES = [
  { price: 'NT$ 1,000', keep: 'NT$ 1,000' },
  { price: 'NT$ 5,000', keep: 'NT$ 5,000' },
  { price: 'NT$ 10,000', keep: 'NT$ 10,000' },
  { price: 'NT$ 30,000', keep: 'NT$ 30,000' },
];

export default function FeeCalculatorPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・0 抽成試算</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">0 抽成試算器</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          DUPE 嘟屁平台成交抽成是 0%，也沒有官方金流綁定。輸入賣價，馬上看到賣家實拿金額：
          賣多少，就拿多少。
        </p>
      </div>

      <FeeCalculator />

      <section className="bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#FFF9F6] text-left">
              <th className="px-4 py-3 font-bold text-[#3B2B33]">成交價</th>
              <th className="px-4 py-3 font-bold text-[#3B2B33]">平台抽成</th>
              <th className="px-4 py-3 font-bold text-[#3B2B33]">賣家實拿</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((row) => (
              <tr key={row.price} className="border-t border-[#F3DEE7]">
                <td className="px-4 py-3 text-[#8C7680]">{row.price}</td>
                <td className="px-4 py-3 font-bold text-emerald-800">0%</td>
                <td className="px-4 py-3 font-bold text-[#3B2B33]">{row.keep}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="space-y-4">
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">試算結果怎麼算？</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            實拿金額＝賣價－平台抽成。因為平台抽成固定是 0%，所以實拿金額就是賣價本身。
            實際收款方式、運費由買賣雙方自行約定，運費不包含在上面的試算裡。
          </p>
        </article>
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">為什麼可以不抽成？</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            因為 DUPE 不做代收金流、不做官方派單物流，只做商品展示看板。交易與交付由買賣雙方自行約定，
            平台不從每筆交易裡抽錢。詳見
            <Link href="/guide/no-fee" className="text-[#D94F7C] font-medium underline">不抽成說明</Link>。
          </p>
        </article>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/products/new" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          + 免費刊登商品
        </Link>
        <Link href="/guide/safety" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          安全交易守則 →
        </Link>
        <Link href="/" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          回首頁看板
        </Link>
      </div>
    </main>
  );
}
