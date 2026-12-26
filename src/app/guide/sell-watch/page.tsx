import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手手錶怎麼賣才有人買？型號、保卡、走時與錶況先寫清｜DUPE 嘟屁',
  description:
    '二手手錶買家先看型號對不對、走時正不正常、盒子保卡齊不齊、錶況傷在哪。刊登前型號寫全、序號遮蔽、走時與功能實測、配件逐項點名、瑕疵特寫誠實揭露，無法保證真偽就照實寫。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-watch' },
  openGraph: {
    title: '二手手錶怎麼賣才有人買？型號、保卡、走時與錶況先寫清',
    description: '型號寫全、序號遮蔽、走時實測、盒卡點名、瑕疵特寫——二手手錶刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-watch',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全，序號只露一部分',
    body: '標題與說明第一行放品牌＋系列＋型號（錶背或保卡上的型號照抄），再加錶徑、機芯類型（自動上鍊／手動上鍊／石英／光動能）與錶帶材質，買家才搜得到、也才能比價。同品牌同外觀常有不同型號，型號沒寫，買家無法確認是不是自己要的那支。序號不要公開完整：照片遮住中段、說明只寫前幾碼或「序號可私訊核對後段」，避免被拿去冒用；保卡上的序號也要同樣遮蔽。',
  },
  {
    title: '② 走時與功能實測，分「確認過」和「沒確認」',
    body: '先寫實測結果，不要只寫「功能正常」：機械錶上鍊後是否走動、放一天誤差大約多少（自己對手機時間量，寫「約快／慢 X 分鐘／日，個人實測」）；石英錶秒針是否走動、上次換電池大約何時；日期、計時、鬧鈴等功能逐項試，試過的寫「已確認」、沒試的寫「未確認」，不要把沒確認寫成正常。停走就照實寫停走，原因不確定就寫不確定，不要猜是電池沒電——也可能是機芯問題，猜錯就是糾紛。有維修、洗油（保養）、換零件或拋光紀錄的，寫年份與有無單據，沒有紀錄就寫無紀錄。',
  },
  {
    title: '③ 盒子、保卡、配件逐項點名',
    body: '內盒、外盒、保卡或保證書、說明書、備用錶節（金屬錶帶拆下的節數）、吊牌，逐項寫有或沒有；保卡寫購買地點類型與年份（專櫃／平行輸入／二手購入），序號遮蔽後拍照佐證。盒卡不齊照樣可以賣，價格由買家判斷，重點是先講清，不要讓買家收到才發現。附的若是副廠錶帶或後換錶帶，明寫非原廠；錶帶目前可戴的腕圍範圍量出來寫，買家才知道合不合手。',
  },
  {
    title: '④ 錶況照片照順序拍，瑕疵誠實揭露',
    body: '照片順序建議：正面全錶、錶背（序號遮蔽）、側面錶冠與按鈕、錶扣與錶帶、盒卡配件攤開一張、最後瑕疵特寫。刮痕、凹痕、鏡面傷、錶盤變色、指針氧化、錶帶龜裂或皮面剝落，逐處特寫並在說明點名位置；用自然光拍，不要用濾鏡修掉傷痕。真偽方面：有專櫃購買證明或鑑定紀錄就附上（個資遮蔽）；無法保證真偽就誠實寫「未經鑑定，無法保證真偽」，不要寫「保證正品」卻拿不出依據。寄送前錶身固定在錶枕或軟墊上再緩衝包裝，退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '二手手錶定價怎麼抓？',
    a: '看同型號、同盒卡齊全度、同錶況「已賣出」的價格，不是別人掛著賣不掉的價格；走時誤差、保養紀錄、錶帶狀況都會影響，本頁不提供行情數字。DUPE 0 抽成，你定的價格扣掉運費就是實拿，定價前先想運費誰出。',
  },
  {
    q: '沒有盒子保卡，還賣得掉嗎？',
    a: '賣得掉，價格通常會低一些。把型號、走時實測與錶況寫得越完整，買家越能判斷；來歷能交代多少寫多少（何時、何處購入），交代不出來就照實寫，不要編故事。',
  },
  {
    q: '序號要公開嗎？怎麼防偽？',
    a: '不要公開完整序號，照片遮中段、說明只露前幾碼，成交前私訊核對即可。真偽無法保證時誠實寫「未經鑑定」；買家若要求鑑定，先約定費用由誰出、鑑定不過怎麼處理，再寄出，不要先寄再吵。',
  },
  {
    q: '在 DUPE 賣二手手錶，平台會抽成或代收嗎？',
    a: 'DUPE 初期零手續費上架、0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。退費依賣家在商品頁明示的承諾（站上口徑為「賣家承諾沒買到 100% 退費」），平台不作保證；保障來自你的狀態揭露、付款前約定與對話紀錄。',
  },
];

export default function SellWatchPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手手錶怎麼賣才有人買？型號、保卡、走時與錶況先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手手錶買家怕四件事——型號對不上、走時不準、盒卡不齊沒先講、照片看不出傷在哪。
          型號寫全但序號遮蔽、走時與功能實測分確認與未確認、配件逐項點名、瑕疵特寫誠實揭露，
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
          五格填好；同樣講究附屬品與真偽揭露的還有
          <Link href="/guide/sell-bag" className="text-[#D94F7C] font-medium underline">二手包怎麼賣</Link>
          與
          <Link href="/guide/sell-shoes" className="text-[#D94F7C] font-medium underline">二手鞋怎麼賣</Link>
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
          免費開店賣二手手錶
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
