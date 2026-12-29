import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手鍵盤怎麼賣才有人買？軸體、逐鍵實測與連線方式先寫清｜DUPE 嘟屁',
  description:
    '二手鍵盤買家先看型號、軸體與配列、有線無線怎麼連、每一顆鍵按不按得下去、鍵帽有沒有打油缺字、線材接收器齊不齊。刊登前逐鍵實測、已確認與未確認分開寫、配件逐項點名、包裝先量三邊，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-keyboard' },
  openGraph: {
    title: '二手鍵盤怎麼賣才有人買？軸體、逐鍵實測與連線方式先寫清',
    description: '型號寫全、逐鍵實測分開揭露、未確認明寫、配件點名與包裝量三邊——二手鍵盤刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-keyboard',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全：軸體、配列、連線方式一次講清',
    body: '標題先放完整型號，再寫配列（100%、80%、65% 等照原廠標示）、軸體種類與顏色、鍵帽材質（查不到就明寫查不到），買家才搜得到。有線、2.4G、藍牙各支援哪些模式逐項寫，不要只寫三模就帶過；支援的系統、能不能換軸（熱插拔或焊接）知道就寫，不知道就寫不清楚。改過鍵帽、換過軸、潤過軸、加過消音墊的，逐項寫是原廠還是改裝；序號不要完整公開，照片遮住部分，成交後再私下核對。',
  },
  {
    title: '② 逐鍵實測：已確認、未確認分開寫，不寫「功能正常」帶過',
    body: '接上電腦逐顆按：每一顆鍵有沒有反應、會不會連點或按了沒字、空白鍵與 Enter 等大鍵有沒有異音或卡住，測到哪裡就寫哪裡。背光逐段看有沒有不亮或色偏，旋鈕、螢幕、側鍵有就逐項測；無線模式實際連一次，藍牙配對能不能解除、2.4G 接收器還在不在。電池續航測了多久就寫多久，沒測就明寫「續航未確認」，不要寫電池健康。鍵帽打油、字體磨損、邊角刮傷逐處揭露；沒測的項目明寫未確認，不要用「完好」保證你沒查過的事。本頁不保證任何一把鍵盤的實際狀況，以賣家刊登當下實測為準。',
  },
  {
    title: '③ 配件逐項點名：線材與接收器缺了，價值差很多',
    body: '連接線、2.4G 接收器、拔鍵器、備用軸、備用鍵帽、原廠盒、說明書，逐項列有或沒有。接收器遺失要先寫清還能不能用有線或藍牙，不要成交後才說。電池有沒有膨脹、漏液、充電異常，知道就寫；有膨脹疑慮的不要寄送，先處理再賣。缺一顆備用軸這種小事最容易變糾紛，先寫清反而好賣。',
  },
  {
    title: '④ 照片照順序拍、包裝先量三邊再約定交貨',
    body: '照片順序：鍵盤正面全貌、背面與腳架、側面高度、鍵帽近照（打油與字體磨損處）、接口與開關、通電背光照、原廠盒，最後配件全家福；刮傷、缺字、鍵帽裂痕各給特寫。寄送前先把包裝後的長寬高三邊量出來，再約定寄送方式與運費由誰付，不要先報運費再量。包裝時鍵盤上方墊保護層避免鍵帽受壓、線材與接收器分開固定不晃，外層再包紙箱；含鋰電池的無線鍵盤寄送前先確認寄件管道規定。能面交當場接電腦逐鍵確認更好。退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '有幾顆鍵按起來怪怪的，還能賣嗎？',
    a: '能賣，明寫哪幾顆鍵有什麼狀況（連點、沒反應、異音）就好，再把其餘已確認的項目寫清。不要只寫「功能正常」帶過，買家收到發現常用鍵壞掉，糾紛比少賣一點錢更麻煩。',
  },
  {
    q: '2.4G 接收器不見了，要先買新的再賣嗎？',
    a: '先揭露再決定。寫清接收器遺失、目前還能用有線還是藍牙、原廠有沒有補買管道（查證過再寫），讓買家判斷。不要自己買來路不明的接收器硬湊，先寫清反而好談。',
  },
  {
    q: '鍵帽打油、字體磨損，要先換新鍵帽再賣嗎？',
    a: '先拍照揭露再決定。打油與磨損是使用痕跡，寫清範圍讓買家自己換鍵帽，常常比賣家先花錢換了買家不喜歡的款式更好。換過鍵帽就寫是不是原廠、原鍵帽還在不在。',
  },
  {
    q: '在 DUPE 賣二手鍵盤，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；鍵盤狀況以賣家實測揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellKeyboardPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手鍵盤怎麼賣才有人買？軸體、逐鍵實測與連線方式先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手鍵盤買家怕的不是小刮傷，是常用鍵連點、接收器遺失、鍵帽打油卻沒寫。
          型號寫全、逐鍵實測分開揭露、沒測就明寫未確認、配件逐項點名、包裝先量三邊，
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
          免費開店賣二手鍵盤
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
