import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手衣怎麼賣才有人買？照片、實寸、瑕疵先寫清｜DUPE 嘟屁',
  description:
    '二手衣賣不掉多半不是價格問題，是買家看不出尺寸與狀況。第一張照片拍全貌、標題放品牌品名顏色尺寸、說明寫平量實寸與瑕疵位置，賣不掉依照片、標題、價格順序改。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-clothes' },
  openGraph: {
    title: '二手衣怎麼賣才有人買？照片、實寸、瑕疵先寫清',
    description: '第一張照片、標題關鍵字、平量實寸與瑕疵揭露——二手衣刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-clothes',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 第一張照片決定有沒有人點進來',
    body: '白天靠窗自然光、平放或掛好拍全貌，背景乾淨。接著補背面、品牌與尺寸標籤、材質標籤、布料近拍，最後拍瑕疵處。顏色以實物為準，修圖調色會讓買家收到後覺得不符。',
  },
  {
    title: '② 標題放買家會搜的字',
    body: '品牌＋品名＋顏色＋尺寸，例如「UNIQLO 女裝米色針織外套 M」。不要只寫「便宜出清」「全新」這類搜不到的字；全新或僅試穿可以寫，但要屬實。',
  },
  {
    title: '③ 說明寫平量實寸，不只寫標籤尺寸',
    body: '二手衣不能試穿，標籤 M 號各品牌差很多。上衣量肩寬、胸寬、衣長、袖長；褲子量腰圍、臀圍、褲長、褲管寬。註明「平量、人工測量可能有 1–2 公分誤差」，買家能拿自己的衣服比對，退換爭議就少。',
  },
  {
    title: '④ 狀況與瑕疵先講，賣家承諾寫明',
    body: '穿過幾次、有沒有污漬毛球褪色、在哪個位置，都寫出來並附近拍。藏瑕疵不會賣比較快，只會換來糾紛。退換約定也先寫：尺寸不合能不能退、運費誰出，付款前講清。',
  },
];

const FAQ = [
  {
    q: '二手衣定價怎麼抓？',
    a: '看同品牌同款「已賣出」的價格，不是別人掛著賣不掉的價格。DUPE 0 抽成，你定的價格扣掉運費就是實拿；定價前先想運費誰出，再決定售價，不要賣出才發現倒貼運費。',
  },
  {
    q: '刊登很久沒人買，先改什麼？',
    a: '依序改：先換第一張照片（夠亮、看得出全貌與顏色），再改標題（補品牌、品名、顏色、尺寸讓人搜得到），最後才調價格。照片與標題沒做好就降價，通常只是少賺。',
  },
  {
    q: '衣服有小瑕疵還能賣嗎？',
    a: '可以，重點是揭露。瑕疵位置拍照、文字寫明、價格反映狀況，買家知情購買就沒爭議；沒寫的瑕疵被發現，才是糾紛與負評的來源。',
  },
  {
    q: '在 DUPE 賣二手衣，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。保障來自你的狀況揭露、付款前約定與對話紀錄。',
  },
];

export default function SellClothesPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手衣怎麼賣才有人買？照片、實寸、瑕疵先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手衣賣不掉，多半不是價格，是買家看不出尺寸合不合、狀況好不好。
          第一張照片拍全貌、標題放品牌品名顏色尺寸、說明寫平量實寸與瑕疵位置，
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
          出貨前把衣服摺好先裝透明袋防水，再裝紙袋或紙箱；寄出後把單號傳給買家。
          店家介紹還沒寫好，先用
          <Link href="/guide/seller-profile" className="text-[#D94F7C] font-medium underline">店家介紹產生器</Link>
          五格填好，買家才敢聯繫你。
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
          免費開店賣二手衣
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
