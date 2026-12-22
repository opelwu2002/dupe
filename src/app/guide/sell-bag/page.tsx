import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手包怎麼賣才有人買？四角、內裡、金具先拍清｜DUPE 嘟屁',
  description:
    '二手包賣不掉多半不是價格，是買家看不出包型、內裡與磨損。照片依正面、背面、底部、內裡、金具、附屬品順序拍，說明寫尺寸、使用次數與瑕疵位置，真偽與附屬品誠實揭露。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-bag' },
  openGraph: {
    title: '二手包怎麼賣才有人買？四角、內裡、金具先拍清',
    description: '照片順序、尺寸與使用感、附屬品與真偽揭露——二手包刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-bag',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 照片照順序拍，買家不用猜',
    body: '先把包內清空、輕拭乾淨，塞柔軟紙巾把包型撐起來。第一張正面全貌，接著背面、底部與四角、打開的內裡、拉鍊與金具、背帶，最後拍瑕疵近拍。白天靠窗自然光、背景乾淨，顏色不要修圖調色，買家收到才不會覺得不符。',
  },
  {
    title: '② 標題與說明寫買家會搜、會比的欄位',
    body: '標題放品牌＋款式或型號＋顏色＋尺寸，例如「品牌名 托特包 米色 A4 可放」。說明補長寬高與提把高度、材質、購入時期與地點（記得才寫）、使用次數大概、能不能放 A4 或筆電。尺寸人工測量，註明可能有 1–2 公分誤差。',
  },
  {
    title: '③ 狀況講具體位置，不要只寫「九成新」',
    body: '「九成新」每個人標準不同。改寫可查證的描述：四角有沒有磨白、內裡有沒有筆痕或黏膩、拉鍊順不順、金具刮痕在哪、邊油有沒有裂。每個位置附近拍，價格反映狀況，買家知情購買就少爭議。',
  },
  {
    title: '④ 附屬品與真偽誠實揭露，不確定就不要賣品牌包',
    body: '防塵袋、盒子、保證卡、收據還在不在，逐項寫「有／無」，有的就一起入鏡；收據拍照先遮住姓名、卡號等個資。不能確定是正品的品牌包不要刊登，也不要用「某品牌風」這類字眼借品牌名——仿冒品刊登可能違法，買家也會直接跳過。',
  },
];

const FAQ = [
  {
    q: '二手包定價怎麼抓？',
    a: '看同品牌同款「已賣出」的價格與狀況，不是別人掛著賣不掉的價格。狀況、附屬品齊不齊、顏色熱不熱門都會影響。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出。',
  },
  {
    q: '包包有使用痕跡還能賣嗎？',
    a: '可以，重點是揭露。四角磨損、內裡痕跡、金具刮痕拍照寫明，價格反映狀況；藏起來的瑕疵被買家發現，才是糾紛與負評的來源。',
  },
  {
    q: '出貨怎麼包裝才不會壓壞包型？',
    a: '包內塞柔軟紙巾或氣泡紙撐住包型，有防塵袋先裝袋，再放紙箱並填滿空隙讓包不晃動。寄出前拍整體與細部照片留底，寄出後把單號傳給買家。',
  },
  {
    q: '在 DUPE 賣二手包，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀況揭露、付款前約定與對話紀錄。',
  },
];

export default function SellBagPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・賣家指南</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手包怎麼賣才有人買？四角、內裡、金具先拍清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手包賣不掉，多半不是價格，是買家看不出包型塌不塌、內裡乾不乾淨、
          磨損在哪裡。照片照順序拍、說明寫尺寸與使用感、附屬品與真偽誠實揭露，
          買家不用問就能判斷，成交自然快。
        </p>
      </div>

      <section className="space-y-4">
        {STEPS.map((s) => (
          <article key={s.title} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h2 className="text-base font-bold text-[#3B2B33]">{s.title}</h2>
            <p className="text-sm text-[#8C7680] leading-relaxed">{s.body}</p>
          </article>
        ))}
        <p className="text-sm text-[#8C7680] leading-relaxed">
          店家介紹還沒寫好，先用
          <Link href="/guide/seller-profile" className="text-[#D94F7C] font-medium underline">店家介紹產生器</Link>
          五格填好；衣服類商品看
          <Link href="/guide/sell-clothes" className="text-[#D94F7C] font-medium underline">二手衣怎麼賣</Link>
          ，買家才敢聯繫你。
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">常見問題</h2>
        {FAQ.map((f) => (
          <article key={f.q} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h3 className="text-sm font-bold text-[#3B2B33]">{f.q}</h3>
            <p className="text-sm text-[#8C7680] leading-relaxed">{f.a}</p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/become-seller" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          免費開店賣二手包
        </Link>
        <Link href="/guide/choose-platform" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          賣二手平台怎麼選 →
        </Link>
        <Link href="/guide/safety" className="px-4 py-2 text-sm text-[#8C7680] hover:text-[#D94F7C]">
          安全交易守則
        </Link>
      </div>
    </main>
  );
}
