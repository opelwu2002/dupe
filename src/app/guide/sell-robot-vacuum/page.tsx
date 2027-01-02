import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手掃地機器人怎麼賣才有人買？滿電實測、自己回座、App解除登錄先寫清｜DUPE 嘟屁',
  description:
    '二手掃地機器人買家先看完整型號與基站組合、滿電實際跑多久、能不能自己回座充電、App帳號有沒有解除登錄與恢復原廠、塵盒濾網主刷邊刷狀況。刊登前實測分開寫已確認與未確認，電池膨脹變形不要賣，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-robot-vacuum' },
  openGraph: {
    title: '二手掃地機器人怎麼賣才有人買？滿電實測、自己回座、App解除登錄先寫清',
    description: '型號與基站組合寫全、滿電實測續航與回座、App解除登錄恢復原廠、耗材揭露、電池異常不賣、包裝先量三邊——二手掃地機器人刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-robot-vacuum',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號與基站組合寫全：主機、基站、拖地功能分開列',
    body: '標題先放完整型號，型號末尾的字母與「＋」組合表記不要省，再分開列：主機型號、基站是單純充電座還是自動集塵／洗拖布基站、基站型號（換過基站就寫現在這台的）、有沒有拖地功能、拖地實際用過還是從未使用。購入年份與製造年份分開寫，記得哪個寫哪個，不要把購入年當製造年；實際使用期間（例如用了半年後收進箱子）也寫。序號不要完整公開，照片遮住部分，成交後再私下核對。買家搜尋靠型號與組合，寫「掃地機器人一台」搜不到也判斷不了。',
  },
  {
    title: '② 滿電實測：跑多久、吸不吸、能不能自己回座，分開確認',
    body: '充滿電實際跑一輪，寫實測結果而不是只寫「功能正常」：滿電跑了多久、掃的範圍大概多大、主刷與邊刷有沒有轉、塵盒裡真的有灰嗎、掃完能不能自己回到基站充電並待命。出發沒多久就自己回座、滿電跑十來分鐘就停、同一處打轉、回不了座要人抱回去、感測器一直報錯、輪子或主刷不轉、異音、漏水——這些症狀逐項明寫，不要藏。測過的才寫，沒測（例如拖地、App連線）明寫未確認。電池換過副廠的也要明寫換的時間，買家會把電池狀況算進出價；電池膨脹、變形、發熱或有異味，屬於安全異常，不要刊登、不要寄送，先停用並依原廠指示處理。',
  },
  {
    title: '③ App解除登錄與恢復原廠：帳號綁著，買家可能用不了',
    body: '很多機型綁定原賣家的App帳號與家中地圖，沒解除登錄，買家可能無法重新配對使用。刊登前依說明書或原廠指引完成解除登錄與恢復原廠設定，並在說明寫「已解除登錄、已恢復原廠」；做不到或不確定步驟，就明寫目前綁定狀態，讓買家先知道。家中地圖、Wi-Fi設定屬於你的隱私，恢復原廠也保護你自己。不要把自己的帳號密碼交給買家「先用著」，那不是解法。',
  },
  {
    title: '④ 耗材與配件點名、照片照順序拍，包裝先量三邊',
    body: '塵盒倒空、濾網與主刷邊刷的磨損拍照呈現，寫上次更換時間，記不得就明寫不清楚；備用濾網、邊刷、拖布、集塵袋逐項列有或沒有，用過的與全新的分開。照片順序：主機正面、基站全貌、底部主刷邊刷輪子、塵盒抽出、型號標籤（序號遮部分）、電源線與插頭、瑕疵特寫，最後配件全家福。寄送前塵盒倒空、可拆部件分開包好，先量包裝後長寬高三邊與重量再約定運費由誰付；內含鋰電池，寄送前先確認物流業者的規定，電池異常的不要寄。能面交當場看它出發、回座更好；退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '滿電只跑十幾分鐘，還能賣嗎？',
    a: '能賣，但明寫實測：滿電跑多久、掃多大範圍、是自己回座還是停在半路。電池衰退的程度買家會反映在出價上，誠實揭露比收到後才發現更少糾紛；若電池膨脹變形或發熱，則不要賣、不要寄，先停用依原廠指示處理。',
  },
  {
    q: '只有主機、基站不見了，還能刊登嗎？',
    a: '能刊登，明寫缺基站、無法充電實測的部分有哪些。沒有對應充電座的主機買家多半當零件機看，先寫清反而找得到對的人；若只有基站留著，也可單獨刊登並寫適用型號。',
  },
  {
    q: 'App帳號還綁著我的帳號，成交後再解除可以嗎？',
    a: '建議刊登前就解除登錄並恢復原廠，說明直接寫已完成，買家最安心。若一時做不到，明寫目前綁定狀態與你能配合的解除方式，不要把帳號密碼交給買家共用。',
  },
  {
    q: '在 DUPE 賣二手掃地機器人，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；掃地機器人狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellRobotVacuumPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手掃地機器人怎麼賣才有人買？滿電實測、自己回座、App解除登錄先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手掃地機器人買家怕的不是外殼小刮傷，是電池衰退跑不久、回不了基站、App帳號還綁著賣家用不了。
          型號與基站組合寫全、滿電實測續航與回座、解除登錄恢復原廠、塵盒濾網主刷邊刷揭露、電池異常就不賣、包裝先量三邊，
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
          <Link href="/guide/sell-dehumidifier" className="text-[#D94F7C] font-medium underline">二手除濕機怎麼賣</Link>
          與
          <Link href="/guide/sell-air-purifier" className="text-[#D94F7C] font-medium underline">二手空氣清淨機怎麼賣</Link>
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
          免費開店賣二手掃地機器人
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
