'use client';

import Link from 'next/link';
import { useMemo, useState} from 'react';

// 店家介紹產生器：學日本 minne／Creema 賣家 profile 安心要素——
// 買家下單前先看「賣家是誰、賣什麼、多久交貨、出問題找誰」，
// profile 寫清楚概念、商品狀況把關、交貨環境與可配合事項，比喊口號更讓人信任。
// 純本機組裝，不上傳、不儲存任何輸入。

const FIELDS = [
{
id: 'what',
label: '主要販售的商品與挑選標準',
placeholder: '例：主要販售日貨雜貨與閒置好物，每件都親自檢查後才上架。',
},
{
id: 'condition',
label: '商品狀況怎麼標示、瑕疵怎麼處理',
placeholder: '例：商品狀況照實標示，有刮傷或缺件會拍照寫明，不用修圖掩蓋。',
},
{
id: 'delivery',
label: '交貨方式與大約時間',
placeholder: '例：台北市松山區面交為主，也可店到店；現貨約好後 2 天內可交貨。',
},
{
id: 'contact',
label: '通常何時回覆',
placeholder: '例：平日晚上與假日回覆較快，留言後請稍等，不要重複傳訊。',
},
{
id: 'after',
label: '收到商品與描述不符時怎麼辦',
placeholder: '例：面交當場驗貨；寄送商品收到後如與描述不符，請在 3 天內聯繫我處理。',
},
] as const;

type FieldId = (typeof FIELDS)[number]['id'];

export default function SellerProfilePage() {
const [values, setValues] = useState<Record<FieldId, string>>({
what: '',
condition: '',
delivery: '',
contact: '',
after: '',
});
const [copied, setCopied] = useState(false);

const filled = FIELDS.filter((f) => values[f.id].trim()).length;

const profile = useMemo(
() =>
FIELDS.map((f) => {
const label = f.label.split('】')[0] + '】';
const body = values[f.id].trim() || '（尚未填寫）';
return `${label}${body}`;
}).join('\n'),
[values],
);

const copy = async () => {
try {
await navigator.clipboard.writeText(profile);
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
<p className="text-xs font-bold tracking-widest text-[#D94F7C]">DUPE 嘟屁・賣家指南</p>
<h1 className="text-2xl font-bold text-[#3B2B33]">店家介紹產生器：五格填好，買家才敢聯繫你</h1>
<p className="text-sm text-[#8C7680] leading-relaxed">
買家看到喜歡的商品後，通常會先看賣場介紹，確認「這位賣家賣什麼、狀況怎麼把關、多久能交貨、
出問題找得到人嗎」，才決定要不要聯繫。照下面五格填，組好後一鍵複製，貼進賣場介紹欄位就好。
</p>
</div>

<section className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-4">
<div className="flex items-center justify-between gap-3">
<h2 className="text-base font-bold text-[#3B2B33]">逐格填寫</h2>
<span className="text-xs text-[#8C7680]">已填 {filled} / {FIELDS.length} 格</span>
</div>
<div className="h-2 rounded-full bg-[#FBEFF3] overflow-hidden" aria-hidden>
<div
className="h-full bg-[#D94F7C] transition-all"
style={{ width: `${(filled / FIELDS.length) * 100}%`}}
/>
</div>
{FIELDS.map((f) => (
<div key={f.id} className="space-y-1">
<label htmlFor={`sp-${f.id}`} className="text-sm font-bold text-[#3B2B33]">
{f.label}
</label>
<textarea
id={`sp-${f.id}`}
className={inputCls}
rows={2}
value={values[f.id]}
onChange={(e) => setValues((v) => ({...v, [f.id]: e.target.value}))}
placeholder={f.placeholder}
/>
</div>
))}
</section>

<section className="bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl p-5 space-y-3">
<div className="flex items-center justify-between gap-3">
<h2 className="text-base font-bold text-[#3B2B33]">組好的店家介紹</h2>
<span className="text-xs text-[#8C7680]">{profile.length} 字</span>
</div>
<pre className="whitespace-pre-wrap text-sm leading-relaxed text-[#3B2B33] bg-white border border-[#F3DEE7] rounded-2xl p-4">{profile}</pre>
<button
type="button"
onClick={copy}
className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl"
>
{copied? '已複製，貼進賣場介紹吧': '一鍵複製店家介紹'}
</button>
<ul className="list-disc pl-5 text-xs text-[#8C7680] leading-relaxed space-y-1">
<li>寫你真的做得到的事：交貨與回覆時間寫保守一點，做到比說得好更讓人信任。</li>
<li>不要放身分證字號、完整地址或銀行帳號；聯繫方式用平台欄位留的 LINE 或電話就好。</li>
<li>面交地點、交貨方式或接單狀態有變，就回來更新介紹，舊資訊最容易讓買家卻步。</li>
<li>本頁只在你的裝置上組裝文字，不上傳、不儲存。</li>
</ul>
</section>

<div className="flex flex-wrap gap-3">
<Link href="/become-seller" className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-sm font-bold rounded-2xl">
還沒開店？免費成為賣家
</Link>
<Link href="/guide/sell" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
看刊登教學 →
</Link>
<Link href="/contact" className="px-4 py-2 border border-[#F3DEE7] bg-white text-sm font-medium rounded-2xl hover:text-[#D94F7C]">
有疑慮找客服 →
</Link>
</div>
</main>
);
}
