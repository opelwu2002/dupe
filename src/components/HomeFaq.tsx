const FAQS = [
  {
    q: '在 DUPE 賣東西要付多少手續費？',
    a: '成交抽成 0%、免費上架，賣多少就拿多少。運費由誰付，要在商品頁或聯繫賣家時先講好：面交通常不用運費，寄送則先確認是賣家吸收還是買家另外付，付款前把總金額確認清楚。',
  },
  {
    q: '付款是付給平台，還是直接付給賣家？',
    a: 'DUPE 不經手貨款，買賣雙方直接約定付款與交貨方式。付款前先聯繫賣家確認商品狀況、總金額與交貨方式，核對帳戶與金額並保留對話和匯款截圖；有疑慮先不要付款，改走檢舉或客服。',
  },
  {
    q: '買不到或商品跟描述不一樣，可以退款嗎？',
    a: '商品頁標示的是「賣家承諾沒買到 100% 退費」，退費責任在賣家，平台不保管款項、也不代墊退款。下單前先問清缺貨、預購失敗與描述不符時怎麼退，並保留約定紀錄；發生爭議可透過客服申訴，平台會要求賣家揭露並協助處理。',
  },
  {
    q: '我想賣東西，要怎麼開始？',
    a: '三步驟就能開店：註冊會員、開立賣場、上架商品。商品名稱、照片、狀況分級與交貨方式寫清楚，買家比較敢聯繫你；店家介紹可先用站內的店家介紹產生器整理。',
  },
  {
    q: '遇到可疑商品或賣家，要找誰？',
    a: '先不要付款，也不要提供密碼或驗證碼。把商品連結與對話截圖寄到客服信箱 opelwu@muse.ai，或從站內聯繫我們頁面反映，我們會協助確認與處理。',
  },
];

export default function HomeFaq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <section className="mx-auto max-w-3xl px-4 py-12" aria-label="常見問題">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 className="text-2xl font-bold text-gray-900">常見問題：費用、付款與退款先看懂</h2>
      <p className="mt-2 text-sm text-gray-600">第一次買或賣，先把誰付錢、付給誰、退費找誰弄清楚，再開始交易。</p>
      <div className="mt-6 space-y-4">
        {FAQS.map((f) => (
          <details key={f.q} className="rounded-2xl border border-gray-200 bg-white p-5">
            <summary className="cursor-pointer font-bold text-gray-900">{f.q}</summary>
            <p className="mt-3 text-sm leading-7 text-gray-700">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-6 text-sm text-gray-600">
        想賣東西？看 <a className="font-bold text-[#D94F7C] underline" href="/become-seller">成為賣家</a>；
        交易前先看 <a className="font-bold text-[#D94F7C] underline" href="/guide/safety">安全守則</a>；
        其他問題到 <a className="font-bold text-[#D94F7C] underline" href="/contact">聯繫我們</a>。
      </p>
    </section>
  );
}
