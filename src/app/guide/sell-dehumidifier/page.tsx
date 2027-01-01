import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手除濕機怎麼賣才有人買？型號查召回、水箱排乾、實測出水先寫清｜DUPE 嘟屁',
  description:
    '二手除濕機買家先看完整型號與除濕能力標示、有沒有召回紀錄、水箱與濾網狀況、開機實測真的出水嗎、異音異味與電源線狀況。刊登前分開確認已確認與未確認，水箱排乾晾乾再包裝，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-dehumidifier' },
  openGraph: {
    title: '二手除濕機怎麼賣才有人買？型號查召回、水箱排乾、實測出水先寫清',
    description: '型號寫全並查召回、水箱濾網揭露、開機實測出水與異音異味、異常不賣、包裝先量三邊——二手除濕機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-dehumidifier',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全，先查召回：除濕能力與年份照標籤抄',
    body: '標題先放完整型號，再照機身標籤抄原廠標示的除濕能力（每日公升數與測試條件，查不到就明寫查不到，不要自己換算坪數）、水箱容量、電壓與製造年份（知道就寫、不知道就寫不清楚）。刊登前用型號查原廠公告與召回資訊：若屬召回對象、又未依原廠指示處理完成，就不要刊登，先聯繫原廠。序號不要完整公開，照片遮住部分，成交後再私下核對。買家搜尋靠型號與能力標示，寫「大台除濕機」搜不到也判斷不了。',
  },
  {
    title: '② 水箱與濾網是衛生關鍵：排乾、洗淨、晾乾再拍照',
    body: '水箱先倒空、沖洗並完全晾乾，寫清水箱有沒有裂痕、把手與浮球是否完整、連續排水孔與水管在不在。濾網逐片列：前置濾網積塵程度拍照呈現，活性碳或 HEPA 濾網（若有）寫型號與上次更換時間，記不得就明寫不清楚，不要只寫「濾網還很新」。機身進出風口的灰塵與黴斑如實拍，不要用香氛蓋氣味；有黴味就明寫程度。買家最怕買回去才發現水箱漏水或濾網停產，寫全反而好賣。',
  },
  {
    title: '③ 開機實測出水：異音、異味、發熱分開確認，異常就不要賣',
    body: '通電運轉一段時間，確認真的有水滴進水箱、各段風量與模式（除濕、乾衣、定時等）逐項切換，測過的才寫，沒測明寫未確認。運轉聲音、震動、出風氣味分開寫：有燒焦味、異常發熱、冒煙、電源線或插頭焦黑破損、本體破裂變形，屬於安全異常，不要刊登，先停用並依原廠指示處理。不要只寫「功能正常」四個字；寫「運轉 1 小時水箱約集水多少、哪個模式未測」更可信。本頁不保證任何一台的實際除濕效果，以賣家刊登當下實測為準。',
  },
  {
    title: '④ 照片照順序拍、包裝先量三邊，季節對了更好賣',
    body: '照片順序：正面全貌、面板燈號、水箱抽出與濾網、背面進風口、型號標籤（序號遮部分）、電源線與插頭、瑕疵特寫，最後配件全家福。遙控器、排水管、說明書、備用濾網逐項列有或沒有。寄送前水箱務必排空晾乾、可拆部件分開包好，先量包裝後長寬高三邊與重量再約定運費由誰付；原箱與緩衝材還在就用原箱。能面交當場開機看集水更好。除濕機是季節家電，梅雨與回南天前刊登，買家正好在找；退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '查到這台型號曾經召回，還能賣嗎？',
    a: '先看原廠公告的處理方式：已依指示維修或更換完成，就把處理紀錄寫進說明；還沒處理，就不要刊登，先聯繫原廠。召回未處理的電器不要轉手，這是安全問題不是價格問題。',
  },
  {
    q: '開機有風、但運轉很久水箱幾乎沒水，怎麼辦？',
    a: '明寫實測條件與結果，例如運轉時間、當時濕度感、集水量，不要寫「除濕正常」。可能是環境太乾，也可能是冷媒或壓縮機問題，賣家無法判斷就明寫未確認，讓買家自己決定，藏著不寫最容易退貨糾紛。',
  },
  {
    q: '濾網已經積塵、快到更換時間，還能賣嗎？',
    a: '能賣，明寫濾網型號、上次更換時間與目前照片，並寫買家需自行更換。買家會把換濾網成本算進出價，誠實揭露比收到後才發現更划算。',
  },
  {
    q: '在 DUPE 賣二手除濕機，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；除濕機狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellDehumidifierPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手除濕機怎麼賣才有人買？型號查召回、水箱排乾、實測出水先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手除濕機買家怕的不是外殼小刮傷，是型號有召回紀錄、水箱漏水或有黴味、開機有風卻不出水。
          型號寫全並查召回、水箱排乾晾乾、濾網狀態揭露、開機實測集水、異音異味分開確認、異常就不賣、包裝先量三邊，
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
          <Link href="/guide/sell-air-purifier" className="text-[#D94F7C] font-medium underline">二手空氣清淨機怎麼賣</Link>
          與
          <Link href="/guide/sell-printer" className="text-[#D94F7C] font-medium underline">二手印表機怎麼賣</Link>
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
          免費開店賣二手除濕機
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
