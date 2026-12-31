import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手螢幕怎麼賣才有人買？亮點暗點、輸入端子與支架先寫清｜DUPE 嘟屁',
  description:
    '二手螢幕買家先看型號尺寸解析度、亮點暗點與色偏在哪裡、HDMI/DP 等輸入端子測過哪些、支架與電源線齊不齊。刊登前用單色畫面分開檢查、已確認與未確認分開寫、配件逐項點名、包裝先量三邊，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-monitor' },
  openGraph: {
    title: '二手螢幕怎麼賣才有人買？亮點暗點、輸入端子與支架先寫清',
    description: '型號寫全、單色畫面查亮暗點、測過的端子分開揭露、配件點名與包裝量三邊——二手螢幕刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-monitor',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全：尺寸、解析度、面板與端子一次講清',
    body: '標題先放完整型號，再寫尺寸、解析度、更新率與面板種類（照原廠標示，查不到就明寫查不到），買家才搜得到。HDMI、DisplayPort、USB-C、VGA 等輸入端子逐項列，USB 集線器、喇叭、耳機孔有就寫。製造年份知道就寫、不知道就寫不清楚；序號不要完整公開，照片遮住部分，成交後再私下核對。',
  },
  {
    title: '② 單色畫面查亮暗點：點、線、色偏分開寫',
    body: '接上電腦切到白色、黑色與灰色單色畫面各看一次：亮點、暗點、直線或橫線、色偏、漏光在哪個位置，逐項寫清，不要只寫「顯示正常」。畫面全貌照與瑕疵特寫照成對拍，買家才知道瑕疵在中央還是邊角。只測過 HDMI 就寫只測 HDMI，沒測的端子明寫未確認，不要寫全部正常。螢幕表面刮傷與顯示瑕疵分開揭露；本頁不保證任何一台螢幕的實際狀況，以賣家刊登當下實測為準。',
  },
  {
    title: '③ 配件逐項點名：支架與電源線缺了，價值差很多',
    body: '原廠支架、底座、電源線或變壓器、訊號線、原廠盒、說明書，逐項列有或沒有。支架遺失要先寫清 VESA 壁掛孔距與能不能壁掛，不要成交後才說。升降、傾斜、旋轉功能測到哪裡寫哪裡；按鈕或搖桿選單能不能操作也逐項確認。缺一條電源線這種小事最容易變糾紛，先寫清反而好賣。',
  },
  {
    title: '④ 照片照順序拍、包裝先量三邊再約定交貨',
    body: '照片順序：正面全貌（開機單色畫面）、背面與支架、側面厚度、端子近照、瑕疵特寫、原廠盒，最後配件全家福。寄送前先把包裝後的長寬高三邊量出來，再約定寄送方式與運費由誰付，不要先報運費再量。包裝時螢幕面加硬板保護、邊角加緩衝、支架與螢幕分開固定不晃，外層再包紙箱。能面交當場接電腦看單色畫面更好。退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '螢幕有一個亮點，還能賣嗎？',
    a: '能賣，明寫亮點位置（中央或邊角）、在什麼顏色畫面看得見，再附全貌照與特寫照。不要只寫「顯示正常」帶過，買家收到才發現，糾紛比少賣一點錢更麻煩。',
  },
  {
    q: '只測過 HDMI，其他端子沒測怎麼辦？',
    a: '明寫「只測 HDMI，DP 與 USB-C 未確認」就好。測過的範圍寫清楚，比寫「全部正常」更可信；買家需要哪個端子，會自己判斷要不要先問你。',
  },
  {
    q: '原廠支架不見了，要先買新的再賣嗎？',
    a: '先揭露再決定。寫清支架遺失、VESA 孔距、目前怎麼立著用，讓買家判斷要不要自己配壁掛架。不要買來路不明的支架硬湊，先寫清反而好談。',
  },
  {
    q: '在 DUPE 賣二手螢幕，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；螢幕狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellMonitorPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手螢幕怎麼賣才有人買？亮點暗點、輸入端子與支架先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手螢幕買家怕的不是小刮傷，是亮點在中央、常用端子沒測、支架遺失卻沒寫。
          型號寫全、單色畫面分開檢查、沒測就明寫未確認、配件逐項點名、包裝先量三邊，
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
          <Link href="/guide/sell-keyboard" className="text-[#D94F7C] font-medium underline">二手鍵盤怎麼賣</Link>
          與
          <Link href="/guide/sell-camera" className="text-[#D94F7C] font-medium underline">二手相機怎麼賣</Link>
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
          免費開店賣二手螢幕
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
