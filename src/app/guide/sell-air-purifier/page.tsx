import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手空氣清淨機怎麼賣才有人買？濾網型號、氣味與風量先寫清｜DUPE 嘟屁',
  description:
    '二手空氣清淨機買家先看完整型號與適用坪數、濾網型號還買不買得到、濾網上次更換時間與變色程度、開機出風有沒有酸味或霉味、各段風量與感測器測過哪些。刊登前分開確認已確認與未確認，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-air-purifier' },
  openGraph: {
    title: '二手空氣清淨機怎麼賣才有人買？濾網型號、氣味與風量先寫清',
    description: '型號與適用坪數寫全、濾網型號與更換時間揭露、出風氣味實聞、各段風量分開確認、配件點名與包裝量三邊——二手空氣清淨機刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-air-purifier',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全：適用坪數與有沒有加濕，先講清',
    body: '標題先放完整型號，再寫原廠標示的適用坪數（查不到就明寫查不到，不要自己換算）、單純清淨還是加濕清淨一體、電壓與製造年份（知道就寫、不知道就寫不清楚）。買家搜尋靠型號與坪數，寫「大台清淨機」搜不到也判斷不了。序號不要完整公開，照片遮住部分，成交後再私下核對。',
  },
  {
    title: '② 濾網是買家的長期成本：型號、更換時間、變色分開寫',
    body: '集塵濾網、脫臭濾網、前置濾網逐片列：濾網型號、上次更換時間（記不得就明寫不清楚）、裝的是原廠還是副廠、目前顏色與積塵程度拍照呈現。濾網變灰變黃不一定是故障，但代表集塵或脫臭能力可能下降，不要只寫「濾網還很新」。更換提醒燈亮不亮、燈號代表什麼依說明書寫，沒查說明書就明寫未確認。買家最怕買回去才發現濾網停產或型號對不上，型號寫全反而好賣。本頁不保證任何一台的實際清淨效果，以賣家刊登當下實測為準。',
  },
  {
    title: '③ 開機實聞實聽：出風氣味、各段風量、感測器分開確認',
    body: '通電運轉一段時間後聞出風口：有沒有酸味、霉味或燒焦味，明寫有或沒有，不要用香氛蓋過去。風量逐段切換確認，某段沒風、異音或震動就明寫哪一段；感測器燈號會不會變、自動模式有沒有反應，測過的才寫，沒測明寫未確認。加濕機型另外寫水箱、加濕濾網與水垢狀況，水箱漏不漏水實測後再寫。不要只寫「功能正常」四個字。',
  },
  {
    title: '④ 照片照順序拍、清潔後再交、包裝先量三邊',
    body: '照片順序：正面全貌、面板燈號、濾網逐片、背面進風口、型號標籤（序號遮部分）、瑕疵特寫，最後配件全家福。交出前依原廠說明清潔前置濾網表面灰塵；集塵與脫臭濾網多數不可水洗，不要為了拍照把濾網洗壞。遙控器、電源線、說明書、備用濾網逐項列有或沒有。寄送前先量包裝後長寬高三邊再約定運費由誰付；加濕機型先倒空水箱並晾乾再包裝。能面交當場開機聞氣味、切風量更好。退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '濾網已經變色、快到更換時間，還能賣嗎？',
    a: '能賣，明寫濾網型號、上次更換時間與目前顏色照片，並寫買家需自行更換。買家會把換濾網的成本算進去出價，誠實揭露比收到後才發現更划算，也少糾紛。',
  },
  {
    q: '開機有淡淡酸味，寫出來會不會賣不掉？',
    a: '寫出來才賣得安心。出風酸味常代表脫臭濾網吸附接近飽和，明寫氣味程度與濾網狀態，讓買家自己判斷要不要換濾網；藏著不寫，買家開機一聞就退，來回運費更貴。',
  },
  {
    q: '感測器和自動模式沒測過怎麼辦？',
    a: '明寫「只測各段風量與出風氣味，感測器與自動模式未確認」就好。測過的範圍寫清楚，比寫「全部正常」更可信。',
  },
  {
    q: '在 DUPE 賣二手空氣清淨機，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；清淨機狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellAirPurifierPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手空氣清淨機怎麼賣才有人買？濾網型號、氣味與風量先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手空氣清淨機買家怕的不是外殼小刮傷，是濾網型號買不到、開機出風有酸味、風量只剩一段。
          型號與適用坪數寫全、濾網型號與更換時間揭露、出風氣味實聞、各段風量分開確認、沒測就明寫未確認、包裝先量三邊，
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
          <Link href="/guide/sell-printer" className="text-[#D94F7C] font-medium underline">二手印表機怎麼賣</Link>
          與
          <Link href="/guide/sell-furniture" className="text-[#D94F7C] font-medium underline">二手家具怎麼賣</Link>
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
          免費開店賣二手空氣清淨機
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
