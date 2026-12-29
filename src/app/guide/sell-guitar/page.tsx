import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手吉他怎麼賣才有人買？琴頸、弦高與電路狀況先寫清｜DUPE 嘟屁',
  description:
    '二手吉他買家先看型號、琴頸有沒有彎、弦高與品絲磨損、電吉他接音箱有沒有雜音、琴盒配件齊不齊。刊登前已確認與未確認分開寫、沒音箱就明寫未測、配件逐項點名、包裝先量三邊，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-guitar' },
  openGraph: {
    title: '二手吉他怎麼賣才有人買？琴頸、弦高與電路狀況先寫清',
    description: '型號寫全、琴頸弦高與電路分開揭露、未確認明寫、配件點名與包裝量三邊——二手吉他刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-guitar',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全、先分電吉他還是木吉他',
    body: '標題先放完整型號，再寫是電吉他、木吉他還是貝斯，買家才搜得到。型號從琴頭、琴身內標籤或刻印確認，查不到就明寫查不到，不要只寫品牌就猜系列。改裝過的拾音器、旋鈕、弦鈕要逐項寫是原廠還是更換過；有沒有摔過、修過、換過品絲，知道就寫，不知道就寫不清楚，不要寫「無維修」去保證你沒查過的事。序號不要完整公開，照片遮住部分，成交後再私下核對。',
  },
  {
    title: '② 琴頸、弦高、品絲與電路分開揭露：已確認、未確認分開寫',
    body: '琴頸看有沒有明顯彎曲或扭曲，弦高量了就寫量測位置與數值，沒量就寫沒量，不要用「手感很好」代替。品絲看磨損與凹痕，逐格彈有沒有打弦、死音，測到哪幾格就寫哪幾格。電吉他接音箱：每個拾音器檔位有沒有聲音、音量音色旋鈕轉動有沒有雜音、插孔有沒有鬆動；沒有音箱可測就明寫「電路未確認」，不要寫功能正常。木吉他看琴身有沒有裂紋、琴橋有沒有浮起、弦鈕能不能正常轉；琴橋疑似浮起不要硬上弦調音，先拍照揭露，必要時請樂器行看過再賣。本頁不保證任何一把琴的實際狀況，以賣家刊登當下實測為準。',
  },
  {
    title: '③ 配件逐項點名：琴盒有無，決定能不能寄',
    body: '硬盒、琴袋、背帶、導線、搖桿、調整工具、原廠文件，逐項列有或沒有。琴盒不只是配件，也是寄送保護：只有薄琴袋時，先想清楚要面交還是加厚包裝，不要成交後才發現寄不了。弦是消耗品，寫清目前弦的狀態與大概更換時間就好，不要把舊弦算成加值。缺搖桿、缺調整工具這種小事最容易變糾紛，先寫清反而好賣。',
  },
  {
    title: '④ 照片照順序拍、包裝先量三邊再約定交貨',
    body: '照片順序：全琴正面、背面、琴頭正背、指板與品絲近照、琴橋與拾音器、旋鈕與插孔、琴盒或琴袋，最後配件全家福；刮傷、凹痕、裂紋、品絲磨損各給特寫。寄送前先把包裝後的長寬高三邊量出來，再約定寄送方式與運費由誰付，不要先報運費再量。包裝時琴放進琴盒或琴袋、琴頭與琴頸周圍填緩衝材固定不晃，外層再包紙箱；弦要不要放鬆依原廠或樂器行建議，不要自己亂調琴頸。能面交當場試彈、接音箱確認更好。退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '沒有音箱，電吉他電路沒測還能賣嗎？',
    a: '能賣，明寫「電路未確認」就好，再把琴頸、品絲、外觀等已確認的項目寫清。不要沒測就寫功能正常，買家接上音箱發現雜音或沒聲音，糾紛比少賣一點錢更麻煩。',
  },
  {
    q: '琴頸有點彎、弦很高，要先調整再賣嗎？',
    a: '先揭露再決定。寫清弦高量測位置與數值、哪幾格打弦，讓買家判斷是調整、送修還是當練習琴。不要自己亂轉琴頸調整桿試運氣，調壞的代價比先揭露高；要調整就找樂器行，並把調整紀錄寫進說明。',
  },
  {
    q: '只有琴袋沒有硬盒，可以寄送嗎？',
    a: '先量包裝後三邊、想清楚保護夠不夠再約定。薄琴袋直接寄，琴頭與琴頸最容易受力損傷；保護不足就改面交，或加厚緩衝與外箱並把方式寫進說明，運費由誰付先約定。',
  },
  {
    q: '在 DUPE 賣二手吉他，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；琴況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellGuitarPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手吉他怎麼賣才有人買？琴頸、弦高與電路狀況先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手吉他買家怕的不是小刮傷，是琴頸彎了、弦高太高、電路有雜音卻沒寫。
          型號寫全、琴頸弦高與電路分開揭露、沒測就明寫未確認、配件逐項點名、包裝先量三邊，
          買家不用問就能判斷，成交自然快，也少糾紛。
          DUPE 0 抽成、平台不經手款項，賣家承諾沒買到 100% 退費。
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
          五格填好；同樣講究實測揭露的
          <Link href="/guide/sell-camera" className="text-[#D94F7C] font-medium underline">二手相機怎麼賣</Link>
          與講究配件點名的
          <Link href="/guide/sell-headphones" className="text-[#D94F7C] font-medium underline">二手耳機怎麼賣</Link>
          也可參考，買家才敢聯繫你。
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
          免費開店賣二手吉他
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
