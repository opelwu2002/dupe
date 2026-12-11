import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'DUPE 嘟屁不抽成：賣多少就拿多少，免費刊登',
  description:
    'DUPE 嘟屁平台成交抽成 0%，賣多少就拿多少，現在免費刊登。沒有官方金流綁定，買賣雙方直接聯繫，平台只做商品展示看板。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/no-fee' },
  openGraph: {
    title: 'DUPE 嘟屁不抽成：賣多少就拿多少，免費刊登',
    description:
      '平台成交抽成 0%，賣多少就拿多少，現在免費刊登。買賣雙方直接聯繫，平台只做商品展示看板。',
    url: 'https://dupe-one.vercel.app/guide/no-fee',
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

export default function NoFeeGuidePage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・平台機制</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">不抽成：賣多少，就拿多少</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          DUPE 嘟屁是一個極簡的 P2P 拍賣資訊平台。平台成交抽成是 0%，也沒有官方金流綁定，
          買賣雙方自己聯繫、自己約交易方式，平台只做商品展示看板。現在免費刊登。
        </p>
      </div>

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
          <h2 className="text-base font-bold text-[#3B2B33]">為什麼可以不抽成？</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            因為 DUPE 不做代收金流、不做官方派單物流，只做看板。交易與交付由買賣雙方自行約定，
            平台不從每筆交易裡抽錢，賣家與買家都少付一層成本。
          </p>
        </article>
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">免費到什麼時候？</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            現在刊登免費，目標是先廣收會員、把看板填滿。只有在免費資源真的不敷使用時，
            才會考慮酌收費用，而且會以加值服務為主，不會回頭對每筆交易抽成。
          </p>
        </article>
        <article className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
          <h2 className="text-base font-bold text-[#3B2B33]">買家有什麼好處？</h2>
          <p className="text-sm text-[#8C7680] leading-relaxed">
            賣家不用把抽成轉嫁到售價上，買家有機會用更實在的價格買到閒置好物。
            交易前請先看<Link href="/guide/safety" className="text-[#D94F7C] font-medium underline">安全交易守則</Link>，面交驗貨、不先匯款。
          </p>
        </article>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/dashboard/products/new" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          + 免費刊登商品
        </Link>
        <Link href="/guide/sell" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          看刊登教學 →
        </Link>
        <Link href="/" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          回首頁看板
        </Link>
      </div>
    </main>
  );
}
