import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '二手帳篷怎麼賣才有人買？先搭起來驗證，配件與黴味先寫清｜DUPE 嘟屁',
  description:
    '二手帳篷買家先看品牌型號與人數、配件齊不齊、有沒有黴斑異味、防水層與拉鍊還行不行、收納後多大。刊登前實際搭一次、配件逐項點名、已確認與未確認分開寫、包裝後量三邊，買家不用問就能判斷。',
  alternates: { canonical: 'https://dupe-one.vercel.app/guide/sell-tent' },
  openGraph: {
    title: '二手帳篷怎麼賣才有人買？先搭起來驗證，配件與黴味先寫清',
    description: '型號寫全、先搭一次驗證、配件逐項點名、黴味與防水層分開揭露、包裝後量三邊——二手帳篷刊登四件事。',
    url: 'https://dupe-one.vercel.app/guide/sell-tent',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const STEPS = [
  {
    title: '① 型號寫全：品牌、人數、內外帳型式一次講清',
    body: '標題先放完整品牌與型號，再寫適用人數、內外帳分離還是連體、購買年份（記得才寫，不確定就明寫不確定）、使用次數與最近一次使用時間。展開尺寸與收納尺寸照原廠標示抄，查不到就實量收納袋長寬並註明實量。改過營柱、換過地釘、補過破洞的逐項寫是原廠還是後補；序號或吊牌照片遮住部分，不要完整公開。',
  },
  {
    title: '② 先搭一次：已確認、未確認分開寫，不寫「狀況良好」帶過',
    body: '刊登前在空地或室內實際搭一次：營柱有沒有彎折裂痕、接頭彈力繩還拉不拉得緊、外帳與內帳有沒有破洞、拉鍊逐條拉順不順、紗網有沒有破。聞味道：悶味、黴味有就明寫程度，不要噴香掩蓋。摸防水層：內側黏手、剝落、膠條翹起逐處揭露；防水還剩多少沒淋雨實測就明寫「防水未實測」，不要保證不漏水。搭不起來或沒地方搭，明寫未搭設驗證，讓買家自己判斷。本頁不保證任何一頂帳篷的實際狀況，以賣家刊登當下驗證為準。',
  },
  {
    title: '③ 配件逐項點名：少一支營柱，整頂就搭不起來',
    body: '外帳、內帳、地布、營柱幾支、營釘幾支、營繩、收納袋、說明書，逐項列有或沒有，數量照實際數，不要照原廠清單抄。缺營釘、缺營繩這種買得到的小件先寫清還能不能補；缺營柱、外帳遺失要先講明，因為買家可能根本搭不起來。修補過的地方寫用什麼補、補在哪，照片給特寫。',
  },
  {
    title: '④ 照片照順序拍、包裝後量三邊再約定交貨',
    body: '照片順序：搭好全貌（含外帳）、只搭內帳的樣子、內部空間、配件全家福逐項排開、收納袋與實量尺寸、破洞黴斑膠條特寫。寄送前先把帳篷完全晾乾再收，潮濕悶在袋裡寄出，買家打開就是黴味糾紛；營柱與營釘等硬物分開包好，不要直接壓在布面上。包裝完成後量長寬高三邊與重量，再約定寄送方式與運費由誰付，不要先報運費再量。能面交當場展開確認更好。退換約定先寫在說明裡。',
  },
];

const FAQ = [
  {
    q: '帳篷有黴斑和味道，還能賣嗎？',
    a: '能賣，先晾乾、能清的先清，剩下的黴斑位置與味道程度拍照明寫就好。不要只寫「狀況良好」帶過，買家收到打開聞到黴味，糾紛比少賣一點錢更麻煩。',
  },
  {
    q: '營釘少了幾支，要先買齊再賣嗎？',
    a: '先揭露再決定。寫清缺幾支、其餘配件齊不齊，讓買家判斷要不要自己補。營釘營繩是消耗小件，缺件明寫通常比賣家硬湊來路不明的配件更好談；缺營柱或外帳則要特別講明。',
  },
  {
    q: '很久沒用、不確定防水還行不行，怎麼寫？',
    a: '明寫「防水未實測」加最後使用年份與保存方式（室內乾燥處或車庫），再把膠條與防水層摸起來的狀況寫清。不要寫「防水沒問題」保證你沒驗證過的事。',
  },
  {
    q: '在 DUPE 賣二手帳篷，平台會抽成或代收嗎？',
    a: 'DUPE 0 抽成，平台不經手款項、不代墊退費，買賣雙方直接聯繫約定付款與交付。賣家承諾沒買到 100% 退費，退費由賣家依承諾處理；帳篷狀況以賣家驗證揭露為準，平台不保證個別商品狀況。',
  },
];

export default function SellTentPage() {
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
        <h1 className="text-2xl font-bold text-[#3B2B33]">二手帳篷怎麼賣才有人買？先搭起來驗證，配件與黴味先寫清</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          先講結論：二手帳篷買家怕的不是小污漬，是少一支營柱搭不起來、打開有黴味、防水層已經黏手剝落卻沒寫。
          型號寫全、先搭一次驗證、配件逐項點名、沒測就明寫未確認、包裝後量三邊，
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
          <Link href="/guide/sell-bicycle" className="text-[#D94F7C] font-medium underline">二手腳踏車怎麼賣</Link>
          與講究尺寸實量的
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
          免費開店賣二手帳篷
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
