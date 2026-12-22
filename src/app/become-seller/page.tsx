import type { Metadata } from 'next';
import Link from 'next/link';
import ConditionGuideSection from '@/components/ConditionGuideSection';

export const metadata: Metadata = {
  title: 'DUPE 嘟屁賣家招募：0 抽成、免費上架，賣多少就拿多少',
  description:
    'DUPE 嘟屁賣家招募：成交抽成 0%、免費上架，賣家實拿成交價全額。註冊實名會員、開立賣場、上架商品三步驟就能開店，台北市松山區面交、店到店都方便。',
  alternates: { canonical: 'https://dupe-one.vercel.app/become-seller' },
  openGraph: {
    title: 'DUPE 嘟屁賣家招募：0 抽成、免費上架，賣多少就拿多少',
    description:
      '成交抽成 0%、免費上架，賣多少就拿多少。三步驟開店：註冊、開賣場、上架商品。',
    url: 'https://dupe-one.vercel.app/become-seller',
    siteName: '嘟屁 (Dupe)',
    locale: 'zh_TW',
    type: 'website',
  },
};

const KEEP_EXAMPLES = [
  { price: 'NT$ 1,000', keep: 'NT$ 1,000' },
  { price: 'NT$ 5,000', keep: 'NT$ 5,000' },
  { price: 'NT$ 10,000', keep: 'NT$ 10,000' },
  { price: 'NT$ 30,000', keep: 'NT$ 30,000' },
];

const STEPS = [
  {
    title: '第 1 步：註冊實名會員',
    body: '到登入／註冊頁點「尚未建立帳號？點此實名註冊」，填寫真實姓名、身分證字號、電話與地址。DUPE 是實名制平台，一組帳號同時是買家也是賣家。',
    cta: '前往註冊',
    href: '/auth',
  },
  {
    title: '第 2 步：開立你的賣場',
    body: '登入後到「賣家管理中心」開立賣場，填好賣場名稱、面交地點與聯繫方式（LINE ID 或電話），買家才能找到你、直接聯繫你。',
    cta: '開立賣場',
    href: '/dashboard/store',
  },
  {
    title: '第 3 步：上架商品',
    body: '拍好商品照片（最多 5 張），寫清楚品名、售價、現貨或預購／代購、含稅或未稅、是否可開發票，按下刊登，商品就會出現在首頁看板。',
    cta: '免費刊登商品',
    href: '/dashboard/products/new',
  },
];

const SAFETY_RULES = [
  {
    title: '優先面交，當面驗貨再付款',
    body: '約在人多的公開場所，例如捷運站出口，當面檢查商品外觀、功能與配件，確認無誤再付款。',
  },
  {
    title: '不要先匯款、不要點不明連結',
    body: 'DUPE 沒有官方金流綁定，也不會用簡訊或 LINE 叫你點連結付款。對方要求先匯款或點開陌生連結時，請先停下來，改約面交。',
  },
  {
    title: '保留對話紀錄與匯款憑證',
    body: '價格、商品狀況、面交時間地點，盡量留在文字對話裡。萬一發生爭議，這些紀錄就是求償或報警時的重要依據。',
  },
  {
    title: '資訊越完整，買家越安心',
    body: '寫明現貨或預購、含稅或未稅、是否可開發票、等待期與「沒買到全額退費」的約定，買家才敢直接聯繫你。',
  },
];

export default function BecomeSellerPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-10">
      {/* Hero */}
      <div className="space-y-3 text-center bg-gradient-to-br from-[#FDEEF4] via-white to-[#F3EDFB] border border-[#F3DEE7] rounded-3xl p-8 shadow-soft">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・賣家招募 ♥</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#3B2B33] leading-snug">
          來 DUPE 開店，
          <span className="text-[#D94F7C]">賣多少就拿多少</span>
        </h1>
        <p className="text-sm text-[#8C7680] leading-relaxed max-w-xl mx-auto">
          DUPE 嘟屁是不抽成、免費上架的 P2P 拍賣看板。目前看板上已有實名賣場「日貨小判」進駐，
          我們正在招募更多賣家——不管是日貨代購、閒置出清、手作小物還是 3C
          好物，都歡迎來開一間屬於你的零抽成賣場。
        </p>
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          <span className="px-3 py-1 text-xs font-bold bg-[#D94F7C] text-white rounded-full">成交抽成 0%</span>
          <span className="px-3 py-1 text-xs font-bold bg-white border border-[#F3DEE7] text-[#D94F7C] rounded-full">免費上架</span>
          <span className="px-3 py-1 text-xs font-bold bg-white border border-[#F3DEE7] text-[#3B2B33] rounded-full">賣家實拿成交價全額</span>
        </div>
        <div className="pt-2">
          <Link
            href="/auth"
            className="inline-block px-8 py-3 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl shadow-soft transition-colors"
          >
            ♥ 免費開店・立即註冊
          </Link>
          <ul
            aria-label="開店費用說明"
            className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 rounded-2xl border border-[#F3DEE7] bg-white/80 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#3B2B33]"
          >
            <li><span className="text-[#D94F7C]">✓</span> 免費刊登</li>
            <li><span className="text-[#D94F7C]">✓</span> 成交抽成 0%</li>
            <li><span className="text-[#D94F7C]">✓</span> 不用先付費，賣多少拿多少</li>
          </ul>
          <p className="text-[11px] text-[#8C7680] mt-2">已有帳號？登入後直接到賣家管理中心開店</p>
        </div>
      </div>

      {/* 實拿全額 */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#3B2B33]">0 抽成，成交價就是你的實拿價</h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          DUPE 不做代收金流、不做官方派單物流，只做商品展示看板，所以不需要從每筆交易裡抽錢。
          成交價多少，買家付給你的就是多少，平台一毛都不抽。
        </p>
        <div className="bg-white border border-[#F3DEE7] rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#FFF9F6] text-left">
                <th className="px-4 py-3 font-bold text-[#3B2B33]">成交價</th>
                <th className="px-4 py-3 font-bold text-[#3B2B33]">平台抽成</th>
                <th className="px-4 py-3 font-bold text-[#3B2B33]">賣家實拿</th>
              </tr>
            </thead>
            <tbody>
              {KEEP_EXAMPLES.map((row) => (
                <tr key={row.price} className="border-t border-[#F3DEE7]">
                  <td className="px-4 py-3 text-[#8C7680]">{row.price}</td>
                  <td className="px-4 py-3 font-bold text-emerald-800">0%</td>
                  <td className="px-4 py-3 font-bold text-[#D94F7C]">{row.keep}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#8C7680] leading-relaxed">
          現在刊登免費，目標是先廣收會員、把看板填滿。只有在免費資源真的不敷使用時，
          才會考慮以加值服務酌收費用，不會回頭對每筆交易抽成。
          想先算算能拿多少，可以用
          <Link href="/fee-calculator" className="text-[#D94F7C] font-medium underline">0 抽成試算器</Link>試算。
        </p>
      </section>

      {/* 三步驟開店 */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#3B2B33]">怎麼開店上架？三步驟就好</h2>
        {STEPS.map((step) => (
          <article key={step.title} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-2">
            <h3 className="text-base font-bold text-[#3B2B33]">{step.title}</h3>
            <p className="text-sm text-[#8C7680] leading-relaxed">{step.body}</p>
            <Link href={step.href} className="inline-block text-sm font-bold text-[#D94F7C] hover:underline">
              {step.cta} →
            </Link>
          </article>
        ))}
        <p className="text-xs text-[#8C7680] leading-relaxed">
          刊登細節可以先看
          <Link href="/guide/sell" className="text-[#D94F7C] font-medium underline">刊登教學</Link>
          ：拍照、寫品名價格、標示現貨或預購，一步步帶你上架。
        </p>
      </section>

      {/* 商品狀態分級：誠實標示、缺陷明示 */}
      <ConditionGuideSection variant="full" />

      {/* 店家介紹範本：買家聯繫前先確認賣家是誰、會不會如期交貨 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-3">
        <h2 className="text-base font-bold text-[#3B2B33]">店家介紹這樣寫，買家才敢聯繫你</h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          買家看到喜歡的商品後，通常會先看賣場介紹，確認「這位賣家賣什麼、多久能交貨、出問題找得到人嗎」，
          才決定要不要聯繫。介紹不用長，照下面四行填就好，開店時貼進賣場介紹欄位再改成你的內容：
        </p>
        <div className="whitespace-pre-line rounded-2xl bg-[#FFF9F6] border border-[#F3DEE7] p-4 text-sm leading-relaxed text-[#3B2B33]">
          {`【賣什麼】主要販售日貨雜貨與閒置好物，商品狀況都照實標示。
【怎麼交貨】台北市松山區面交為主，也可店到店；現貨約好後 2 天內可交貨，預購會先講明等待期。
【聯繫時間】平日晚上與假日回覆較快，留言後請稍等，不要重複傳訊。
【售後約定】面交當場驗貨；寄送商品收到後如與描述不符，請在 3 天內聯繫我處理。`}
        </div>
        <ul className="list-disc pl-5 text-sm text-[#8C7680] leading-relaxed space-y-1">
          <li>寫你真的做得到的事：交貨時間、回覆時間寫保守一點，做到比說得好更讓人信任。</li>
          <li>不要放身分證字號、完整地址或銀行帳號；聯繫方式用平台欄位留的 LINE 或電話就好。</li>
          <li>賣場資訊有變（面交地點、交貨方式、暫停接單）就回來更新，舊資訊最容易讓買家卻步。</li>
        </ul>
        <p className="text-xs text-[#8C7680] leading-relaxed">
          不知道怎麼下筆？用
          <Link href="/guide/seller-profile" className="text-[#D94F7C] font-medium underline">店家介紹產生器</Link>
          五格填好、一鍵複製。還沒開店？先
          <Link href="/auth" className="text-[#D94F7C] font-medium underline">註冊實名會員</Link>
          ，再到賣家管理中心開立賣場，把這四行填好就能上架。
        </p>
      </section>

      {/* 面交地點 */}
      <section className="bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl p-5 space-y-2">
        <h2 className="text-base font-bold text-[#3B2B33]">面交地點：台北市松山區為主，店到店也方便</h2>
        <ul className="list-disc pl-5 text-sm text-[#8C7680] leading-relaxed space-y-1">
          <li>
            面交以台北市松山區為主，例如小巨蛋、捷運松山站一帶的捷運站出口，公開場所當面點交最安心。
          </li>
          <li>也可以約 7-11、全家店到店，或宅配寄送，運費與方式由買賣雙方自行約定。</li>
          <li>高單價 3C 或貴重商品，建議面交當面測試、當面點交。</li>
          <li>開店時填寫的面交地點會顯示在商品頁，買家一看就知道方不方便交易。</li>
        </ul>
      </section>

      {/* 安全交易守則 */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#3B2B33]">安全交易守則，開店前先知道</h2>
        {SAFETY_RULES.map((rule) => (
          <article key={rule.title} className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-1">
            <h3 className="text-base font-bold text-[#3B2B33]">{rule.title}</h3>
            <p className="text-sm text-[#8C7680] leading-relaxed">{rule.body}</p>
          </article>
        ))}
        <p className="text-xs text-[#8C7680] leading-relaxed">
          完整守則請看
          <Link href="/guide/safety" className="text-[#D94F7C] font-medium underline">安全交易守則</Link>
          。看到可疑商品或買家，請透過
          <Link href="/contact" className="text-[#D94F7C] font-medium underline">聯絡與檢舉頁面</Link>告訴我們。
        </p>
      </section>

      {/* 平台不介入交易金流 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-2">
        <h2 className="text-base font-bold text-[#3B2B33]">先說清楚：平台不介入交易金流</h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          DUPE 只提供商品資訊刊登與展示看板服務，不提供線上代收金流、信用卡收單或官方派單物流服務。
          買家會用你留下的 LINE 或電話直接聯繫你，付款方式、交貨方式與時間地點，都由買賣雙方自行約定。
          平台不經手貨款，也不承擔買賣雙方的履約與瑕疵擔保責任，交易前請務必約好面交驗貨、保留對話紀錄。
        </p>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-[#D94F7C] to-[#8B7BC7] rounded-3xl p-6 sm:p-8 text-center text-white space-y-3 shadow-soft">
        <h2 className="text-xl font-bold">現在就免費開店，賣多少拿多少</h2>
        <p className="text-sm text-white/90 leading-relaxed">
          註冊實名會員、開賣場、上架商品，三步驟完成。0 抽成、免費上架，你的賣場等你來開。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link
            href="/auth"
            className="px-6 py-2.5 bg-white text-[#D94F7C] text-sm font-bold rounded-2xl hover:bg-[#FFF9F6] transition-colors"
          >
            ♥ 免費開店・立即註冊
          </Link>
          <Link
            href="/guide/sell"
            className="px-6 py-2.5 border border-white/70 text-white text-sm font-medium rounded-2xl hover:bg-white/10 transition-colors"
          >
            先看刊登教學 →
          </Link>
        </div>
        <ul
          aria-label="開店費用說明"
          className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 pt-1 text-xs sm:text-sm font-bold text-white"
        >
          <li>✓ 免費刊登</li>
          <li>✓ 成交抽成 0%</li>
          <li>✓ 不用先付費，賣多少拿多少</li>
        </ul>
      </section>

      {/* 電子報訂閱 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-5 text-center space-y-2">
        <p className="text-sm text-[#3B2B33] leading-relaxed">
          二手挖寶與省錢技巧，雙週一封：
          <a
            href="https://opel.kit.com/fa92f7dfe0"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#D94F7C] underline hover:text-[#B93A66]"
          >
            訂閱《宇沛生活實驗室》電子報（免費）
          </a>
        </p>
        <p className="text-[11px] text-[#8C7680] leading-relaxed">
          訂閱即同意收到電子報；email 只用於寄送，不提供第三方，每封可一鍵退訂。
        </p>
      </section>

      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          回首頁逛逛
        </Link>
        <Link href="/fee-calculator" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          0 抽成試算器 →
        </Link>
        <Link href="/guide/no-fee" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          不抽成說明 →
        </Link>
      </div>
    </main>
  );
}
