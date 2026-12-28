import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手嬰兒推車怎麼賣才有人買？型號年份、安全檢查與折疊尺寸先寫清｜DUPE 嘟屁',
  description:
    '二手嬰兒推車買家先看型號與使用年份、有沒有召回、安全帶扣具與煞車是否正常、折疊後尺寸與交車方式。刊登前標籤拍照、功能逐項實測、配件點名、面交或寄送先約定，買家不用問就能判斷安不安全。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-stroller' },
  openGraph: {
    title: '二手嬰兒推車怎麼賣才有人買？型號年份、安全檢查與折疊尺寸先寫清',
    description: '型號年份、安全實測、配件點名、折疊交車——二手嬰兒推車刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-stroller',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號、年份先寫清，召回與使用期間先查',
    body: '標題與說明第一行放品牌＋型號（照車架標籤抄），再加購入年份、使用期間、適用月齡與承重（說明書或標籤有寫才寫，沒有就寫不知道）。刊登前用品牌＋型號查原廠或主管機關有沒有召回、維修公告，查過就寫「已查無召回（查詢日期）」，查不到就誠實寫未確認，不要保證安全。原廠有標示標準使用期間的，超過就不要賣給下一個寶寶，改以回收或廢棄處理；年份太久、標籤看不清的，買家通常直接略過，先講清楚反而省時間。',
  },
  {
    title: '② 安全功能逐項實測：安全帶、扣具、煞車、折疊鎖定',
    body: '推車是載寶寶的，買家最怕安全零件老化。逐項實測並寫結果：五點式安全帶有無磨損斷裂、扣具開合是否確實、煞車踩下後推不推得動、折疊與展開鎖定會不會鬆脫、車輪轉動與轉向是否順暢、座椅傾斜調整是否正常。沒測的項目寫「未確認」，不要用「功能正常」一句帶過全部。曾經維修、換過零件、摔過或泡過水的，逐項揭露；安全帶或扣具已損壞的，不要刊登販售。',
  },
  {
    title: '③ 座布清潔、配件點名，照片拍到標籤與瑕疵',
    body: '可拆座布先洗淨完全晾乾，奶漬、口水痕、黴斑、異味（菸味、寵物味）誠實揭露並特寫。配件逐項點名「有／沒有」：雨罩、遮陽篷、置物籃、杯架、提籃轉接座、說明書、原廠外箱，照片出現的東西要跟實際交付一致。照片順序：整車展開、折疊後、車架標籤（型號年份）、安全帶扣具、車輪與煞車、座布瑕疵特寫。保管場所是室內還是陽台車庫，也寫一句，買家很在意。',
  },
  {
    title: '④ 折疊尺寸實量，面交試推或寄送先約定',
    body: '折疊後實量長寬高與重量寫進說明，買家才知道放不放得進車廂與電梯；寄送前把折疊鎖定再用束帶固定，避免運送中自行展開，突出處包緩衝材，座布防水包覆。運費誰出、用哪種寄送、寄送損傷怎麼處理，付款前在對話約定並留紀錄，本頁不提供運費行情。推車體積大，面交當面試推、試折疊、試煞車最省糾紛，寫大概區域與可面交時段即可，不要公開完整地址。',
  },
];

const FAQ = [
  {
    q: '二手嬰兒推車定價怎麼抓？',
    a: '看同品牌、同型號、年份與狀況相近「已賣出」的價格，不是別人掛著賣不掉的價格；使用年份、配件齊全度與座布狀況都會影響，本頁不提供行情數字。DUPE 0 抽成，你定的價格扣掉你負擔的運費就是實拿，體積大運費不便宜，定價前先想面交還是寄送。',
  },
  {
    q: '推車放了好幾年，還可以賣嗎？',
    a: '先看原廠標示的標準使用期間與召回公告，超過使用期間、安全帶扣具老化龜裂、煞車或折疊鎖定不確實的，不要賣給下一個寶寶。年份與保管狀況誠實寫清，讓買家自行判斷；不確定的安全項目寫未確認，不要保證沒問題。',
  },
  {
    q: '說明書不見了怎麼辦？',
    a: '先到原廠官網查同型號電子說明書，有就把連結或「原廠官網可下載」寫進說明；沒有就誠實寫說明書遺失。適用月齡、承重與折疊方式不要憑記憶寫，查不到就寫不知道。',
  },
  {
    q: '在 DUPE 賣二手嬰兒推車，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。退費依賣家在商品頁明示的承諾（站上口徑為「賣家承諾沒買到 100% 退費」），平台不作保證；保障來自你的年份揭露、安全實測、配件點名與對話紀錄。',
  },
];

export default function SellStrollerPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手嬰兒推車怎麼賣才有人買？型號年份、安全檢查與折疊尺寸先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手嬰兒推車買家怕四件事——型號年份不清楚、安全零件老化沒講、座布與配件狀況看不出來、折疊後放不放得進車廂。
          型號年份寫清、安全功能逐項實測、配件點名、折疊尺寸與交車方式先約定，
          買家不用問就能判斷，成交自然快，也少糾紛。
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
          五格填好；同樣要實量尺寸與約定搬運的還有
          <Link href="/guide/sell-furniture" className="text-[#D94F7C] font-medium underline">二手家具怎麼賣</Link>
          與
          <Link href="/guide/sell-bicycle" className="text-[#D94F7C] font-medium underline">二手腳踏車怎麼賣</Link>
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
          免費開店賣二手嬰兒推車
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
