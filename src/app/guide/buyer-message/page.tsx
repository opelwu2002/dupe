'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

// 買家詢問訊息產生器：學日本フリマ「あいさつ→買うつもり→聞きたいこと」三段式，
// 議價不單方面指定金額、附「不方便也沒關係」的退路句，賣家比較好回覆。
// 純本機組裝，不上傳、不儲存任何輸入。

const INTENTS = [
  { id: 'stock', label: '確認還在不在', ask: '請問這件還在嗎？如果還在，我想進一步確認交易方式。' },
  { id: 'condition', label: '問商品狀況／補照片', ask: '不好意思，想確認商品目前的狀況：有沒有明顯刮傷、缺件或功能異常？方便的話，也想看一下背面／細節的照片，謝謝。' },
  { id: 'delivery', label: '問交貨方式', ask: '請問交貨方式可以面交還是寄送？如果是寄送，運費大約多少、幾天內可以寄出呢？' },
  { id: 'preorder', label: '預購／代購確認', ask: '請問這件是現貨還是預購代購？總價（含運費與稅）、預計到貨時間，以及沒買到或缺貨時的退款方式與期限，可以先跟我確認嗎？' },
  { id: 'bundle', label: '合併購買・禮貌議價', ask: '我想連同您賣場裡其他商品一起購買，不知道合併購買的話，價格或運費上有沒有一點優惠的空間？如果不方便也完全沒關係，我再依原價考慮，謝謝您。' },
] as const;

export default function BuyerMessagePage() {
  const [product, setProduct] = useState('');
  const [intentId, setIntentId] = useState<(typeof INTENTS)[number]['id']>('stock');
  const [extra, setExtra] = useState('');
  const [copied, setCopied] = useState(false);

  const message = useMemo(() => {
    const intent = INTENTS.find((i) => i.id === intentId) ?? INTENTS[0];
    const name = product.trim();
    const lines = [
      '您好，初次聯繫，不好意思打擾了。',
      name ? `我對「${name}」有興趣，正在考慮購買。` : '我對這件商品有興趣，正在考慮購買。',
      intent.ask,
    ];
    if (extra.trim()) lines.push(extra.trim());
    lines.push('謝謝您撥空回覆，祝順心！');
    return lines.join('\n');
  }, [product, intentId, extra]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputCls =
    'w-full rounded-2xl border border-[#F3DEE7] bg-white px-4 py-3 text-sm text-[#3B2B33] outline-none focus:border-[#D94F7C]';

  return (
    <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・買家指南</p>
        <h1 className="text-2xl font-bold text-[#3B2B33]">買家詢問訊息產生器：禮貌問賣家，一鍵複製</h1>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          第一次聯繫賣家不知道怎麼開口？照「招呼 → 購買意願 → 具體問題」三段寫，短短幾句就不失禮，
          賣家也比較願意回覆。付款前先把庫存、狀況、交貨與退款條件問清楚，再決定要不要買。
        </p>
      </div>

      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-4">
        <div className="space-y-1">
          <label htmlFor="bm-product" className="text-sm font-bold text-[#3B2B33]">商品名稱（可留空）</label>
          <input
            id="bm-product"
            className={inputCls}
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="例：Kingston 4GB DDR2 伺服器記憶體 8 條包"
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-bold text-[#3B2B33]">你想問什麼？</p>
          <div className="flex flex-wrap gap-2">
            {INTENTS.map((i) => (
              <button
                key={i.id}
                type="button"
                onClick={() => setIntentId(i.id)}
                className={
                  intentId === i.id
                    ? 'px-3 py-2 rounded-2xl bg-[#D94F7C] text-white text-sm font-bold'
                    : 'px-3 py-2 rounded-2xl border border-[#F3DEE7] bg-white text-sm text-[#3B2B33] hover:text-[#D94F7C]'
                }
              >
                {i.label}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-1">
          <label htmlFor="bm-extra" className="text-sm font-bold text-[#3B2B33]">補充一句（可留空）</label>
          <input
            id="bm-extra"
            className={inputCls}
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
            placeholder="例：我住台北松山區，方便約捷運站面交。"
          />
        </div>
      </section>

      <section className="bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-bold text-[#3B2B33]">組好的訊息</h2>
          <span className="text-xs text-[#8C7680]">{message.length} 字</span>
        </div>
        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-[#3B2B33] bg-white border border-[#F3DEE7] rounded-2xl p-4">{message}</pre>
        <button
          type="button"
          onClick={copy}
          className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl"
        >
          {copied ? '已複製，貼給賣家吧' : '一鍵複製訊息'}
        </button>
        <p className="text-xs text-[#8C7680] leading-relaxed">
          小提醒：商品頁若寫「不議價」，就不要再問優惠；訊息裡不要放完整地址、身分證字號、銀行帳號或驗證碼。
          賣家回覆後，不論買不買，都回一句謝謝，交易氣氛會好很多。本頁只在你的裝置上組裝文字，不上傳、不儲存。
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/guide/safety" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
          付款前先看安全交易守則
        </Link>
        <Link href="/" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          回首頁逛商品 →
        </Link>
        <Link href="/contact" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
          有疑慮找客服 →
        </Link>
      </div>
    </main>
  );
}
