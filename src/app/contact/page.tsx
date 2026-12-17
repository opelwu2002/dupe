'use client';

import { getSystemAuthHeaders } from '@/lib/systemApi';
import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import {
  ContactPageConfig,
  DEFAULT_CONTACT_PAGE_CONFIG,
  FeedbackTicket,
} from '@/lib/portalConfig';

// 客服聯繫入口（F1）：公開客服信箱固定使用 opelwu@muse.ai，不公開私人信箱；
const SUPPORT_EMAIL = 'opelwu@muse.ai';
const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  '【DUPE 嘟屁】客服詢問'
)}&body=${encodeURIComponent(
  '您好，我想詢問 DUPE 嘟屁客服：\n\n問題說明：\n\n訂單或商品連結（沒有可留空）：\n\n希望回覆方式（Email／站內留言板）：\n\n※ 請勿填寫密碼、身分證字號、銀行帳號或驗證碼。'
)}`;
// 後台舊設定若仍存私人信箱，顯示前一律換成公開客服信箱
const scrubPrivateEmail = (text: string) =>
  text.replace(/[A-Za-z0-9._%+-]+@gmail\.com/g, SUPPORT_EMAIL);

// 客服 FAQ 精華短版（彥彥 012）：先講清楚金流邊界，再給買家可直接照做的下一步。
const SUPPORT_FAQ_SHORT = [
  {
    title: '平台不經手金流',
    body: 'DUPE 嘟屁是買賣雙方聯繫與刊登的平台，不代收貨款、也不保管款項。付款、退款都由買家與賣家依雙方確認的條件直接處理；有爭議時，客服可協助聯繫與整理紀錄，但不會宣稱平台能直接退錢給您。',
  },
  {
    title: '現貨／代購，先確認再付款',
    body: '下單前請向賣家確認：是現貨還是預購代購、是否買得到、總價（含運費與稅）、出貨時間，以及沒買到或缺貨時的退款方式與期限。條件寫在對話或訂單裡，確認好再付款。',
  },
  {
    title: '匯款前，多看一眼',
    body: '匯款前核對收款戶名、金額與賣家身分是否一致；不要點陌生連結付款，也不要提供密碼、驗證碼或身分證字號。保留匯款證明與對話截圖；覺得不對勁就先停下來，來信客服確認，不要急著匯。',
  },
  {
    title: '退款／客訴，附連結與截圖',
    body: '退款或客訴會轉交客服負責人豚豚親自確認。請附上商品或訂單連結、與賣家的對話截圖、付款證明（帳號請遮蔽）和事情經過；資料越完整，越能一次查清楚、少來回補件。',
  },
  {
    title: '先接住，再給下一步',
    body: '收到詢問後，客服會先確認我們理解您的問題，再告訴您下一步由誰處理、需要補什麼資料、會用 Email 還是站內留言板回覆。您不用重複說明同一件事。',
  },
];

const FEEDBACK_CATEGORIES: Array<FeedbackTicket['category']> = [
  '一般平台諮詢',
  '賣場與商品刊登問題',
  '預購代購與退費申訴',
  '企業採購與合作提案',
  '檢舉違規與警政協查',
];

export default function ContactPage() {
  const [contactConfig, setContactConfig] = useState<ContactPageConfig>(
    DEFAULT_CONTACT_PAGE_CONFIG
  );
  const [tickets, setTickets] = useState<FeedbackTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // 表單欄位
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<FeedbackTicket['category']>('一般平台諮詢');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [isPublic, setIsPublic] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  // 留言板查詢關鍵字（可依主旨或自己的信箱查詢私密留言回覆）
  const [boardSearch, setBoardSearch] = useState('');

  const loadContactData = useCallback(async (ownEmail?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/system', {
        method: 'POST',
        headers: await getSystemAuthHeaders(),
        body: JSON.stringify({
          action: 'get_contact_and_feedback',
          payload: { email: ownEmail || '' },
        }),
      });
      const data = await res.json();
      if (data.ok) {
        if (data.contactPage) {
          const scrubbed = JSON.parse(
            scrubPrivateEmail(JSON.stringify(data.contactPage))
          ) as ContactPageConfig;
          setContactConfig({ ...scrubbed, contactEmail: SUPPORT_EMAIL });
        }
        if (data.feedbackTickets)
          setTickets(
            data.feedbackTickets.map((t: FeedbackTicket) => ({
              ...t,
              adminReply: t.adminReply ? scrubPrivateEmail(t.adminReply) : t.adminReply,
            }))
          );
      }
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadContactData();
    // 若已登入會員，自動帶入實名姓名、信箱與電話
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const meta = user.user_metadata || {};
        if (meta.full_name) setName(meta.full_name);
        if (user.email) setEmail(user.email);
        if (meta.phone) setPhone(meta.phone);
      }
    });
  }, [loadContactData]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage(null);

    try {
      const res = await fetch('/api/system', {
        method: 'POST',
        headers: await getSystemAuthHeaders(),
        body: JSON.stringify({
          action: 'submit_feedback',
          payload: {
            name,
            email,
            phone,
            category,
            subject,
            content,
            isPublic: category === '檢舉違規與警政協查' ? false : isPublic,
          },
        }),
      });
      const result = await res.json();
      if (result.ok) {
        setSubmitMessage(
          '✓ 您的意見與留言已成功送出！管理團隊將於後台審閱並直接於下方留言板或透過信箱回覆您。'
        );
        setSubject('');
        setContent('');
        if (result.ticket) {
          setTickets((prev) => [result.ticket, ...prev]);
        }
      } else {
        setSubmitMessage(`送出失敗：${result.error}`);
      }
    } catch {
      setSubmitMessage('網路連線異常，請稍後再試或直接來信 opelwu@muse.ai');
    }
    setSubmitting(false);
  };

  // 顯示公開留言，或當使用者輸入自己的 Email 時可一併查閱自己的非公開留言與官方回覆
  const handleBoardSearch = () => {
    const q = boardSearch.trim();
    if (q.includes('@')) loadContactData(q);
  };

  const visibleTickets = tickets.filter((t) => {
    const q = boardSearch.trim().toLowerCase();
    const isOwnerSearching = q && t.email.toLowerCase() === q;
    if (!t.isPublic && !isOwnerSearching) return false;
    if (!q) return true;
    return (
      t.subject.toLowerCase().includes(q) ||
      t.content.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q) ||
      (t.adminReply || '').toLowerCase().includes(q) ||
      isOwnerSearching
    );
  });

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      {/* 頂部企業形象與標題橫幅 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-6 sm:p-8 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#F3DEE7] pb-5">
          <div>
            <span className="inline-block px-2.5 py-0.5 text-[10px] font-bold tracking-widest bg-[#D94F7C] text-white rounded-2xl mb-2">
              CONTACT & SUPPORT CENTER
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-[#3B2B33]">
              {contactConfig.pageTitle}
            </h1>
            <p className="text-xs text-[#8C7680] mt-1.5 leading-relaxed max-w-3xl">
              {contactConfig.pageSubtitle}
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              className="inline-block px-4 py-2 border border-[#F3DEE7] bg-[#FFF9F6] hover:bg-white text-xs font-medium text-[#3B2B33] rounded-2xl"
              href="/"
            >
              ← 返回拍賣首頁
            </Link>
          </div>
        </div>

        {/* 官方營運主體與聯絡信箱卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 text-xs">
          <div className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1.5">
            <div className="text-[11px] text-[#8C7680]">營運管理機構</div>
            <div className="font-bold text-[#3B2B33] text-sm leading-snug">
              {contactConfig.companyName}
            </div>
            <div className="text-[11px] text-[#8C7680] pt-1">
              {contactConfig.headquartersNote}
            </div>
          </div>

          <div className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1.5">
            <div className="text-[11px] text-[#8C7680]">官方客服與商務聯絡信箱</div>
            <div className="font-bold text-[#D94F7C] text-sm font-mono">
              {SUPPORT_EMAIL}
            </div>
            <div className="flex items-center space-x-2 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-2.5 py-1 bg-white border border-[#F3DEE7] hover:border-[#D94F7C] text-[11px] font-medium rounded-2xl"
              >
                {copiedEmail ? '✓ 已複製信箱' : '複製信箱'}
              </button>
              <a
                href={SUPPORT_MAILTO}
                className="px-2.5 py-1 bg-[#D94F7C] text-white text-[11px] font-medium rounded-2xl"
              >
                寄客服詢問信
              </a>
            </div>
          </div>

          <div className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1.5">
            <div className="text-[11px] text-[#8C7680]">服務時間與處理時效</div>
            <div className="font-bold text-[#3B2B33] leading-snug">
              {contactConfig.serviceHours}
            </div>
            <div className="text-[11px] text-[#8C7680] pt-1">
              一般諮詢與合作提案約 1 個工作天內於留言板或信箱回覆。
            </div>
          </div>
        </div>

        {contactConfig.announcement && (
          <div className="mt-4 p-3.5 bg-[#FFF9F6] border-l-4 border-[#D94F7C] text-xs text-[#3B2B33] leading-relaxed">
            <strong>官方服務公告：</strong>
            {contactConfig.announcement}
          </div>
        )}
      </section>

      {/* 客服 FAQ 精華短版：先看這 5 點，再填表或寄信 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-6 sm:p-8 shadow-soft space-y-4">
        <div>
          <h2 className="text-base font-bold text-[#3B2B33] border-l-4 border-[#D94F7C] pl-2.5">
            客服 FAQ 精華短版
          </h2>
          <p className="text-xs text-[#8C7680] mt-1.5 leading-relaxed">
            先看這 5 點，多數交易問題都能先自己確認；還需要幫忙，再用下方表單或寄信到 {SUPPORT_EMAIL}。
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {SUPPORT_FAQ_SHORT.map((item, index) => (
            <article
              key={item.title}
              className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1.5 text-xs"
            >
              <h3 className="font-bold text-[#3B2B33]">
                {index + 1}. {item.title}
              </h3>
              <p className="text-[#8C7680] leading-relaxed">{item.body}</p>
            </article>
          ))}
          <article className="p-4 bg-[#FFF9F6] border border-[#D94F7C] rounded-2xl space-y-2 text-xs">
            <h3 className="font-bold text-[#D94F7C]">還是不確定？直接問客服</h3>
            <p className="text-[#8C7680] leading-relaxed">
              附上商品或訂單連結與截圖，客服先接住問題，再告訴您下一步。
            </p>
            <a
              href={SUPPORT_MAILTO}
              className="inline-block px-3 py-1.5 bg-[#D94F7C] text-white text-[11px] font-medium rounded-2xl"
            >
              寄客服詢問信
            </a>
          </article>
        </div>
      </section>

      {/* 中段雙欄：左側「常見問題與三大服務專責說明」 ＋ 右側「線上意見反映與客服留言表單」 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 左欄：服務專責說明與 FAQ */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-[#F3DEE7] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-[#3B2B33] border-l-4 border-[#D94F7C] pl-2.5">
              三大服務與專案窗口說明
            </h2>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1">
                <div className="font-bold text-[#3B2B33]">
                  1. 實名制賣場開立與買賣家諮詢窗口
                </div>
                <p className="text-[#8C7680] leading-relaxed">
                  協助賣家完成實名認證、開立零抽成賣場、5 張實拍照片上傳、多規格含稅／未稅設定，以及預購／代購沒買到退費保障機制設定。
                </p>
              </div>
              <div className="p-3.5 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1">
                <div className="font-bold text-[#3B2B33]">
                  2. 企業 B2B 採購、二／三聯發票報帳與跨界合作提案
                </div>
                <p className="text-[#8C7680] leading-relaxed">
                  宇沛實業股份有限公司歡迎各大品牌商、日貨批發、工程與長照設備供應商進駐合作，或透過 opelwu@muse.ai 洽談專案合作。
                </p>
              </div>
              <div className="p-3.5 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1">
                <div className="font-bold text-[#D94F7C]">
                  3. 交易糾紛申訴與警政／司法機關實名調閱窗口
                </div>
                <p className="text-[#8C7680] leading-relaxed">
                  若遇賣家違反「預購／代購未買到全額退費承諾」或疑似交易詐欺，請於右側表單選擇「檢舉違規與警政協查」，本平台將全力配合司法警察機關調閱實名清冊。
                </p>
              </div>
            </div>
          </div>

          {/* 常見問題 FAQ */}
          <div className="bg-white border border-[#F3DEE7] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-[#3B2B33] border-l-4 border-[#D94F7C] pl-2.5">
              常見問題與交易保障指南 (FAQ)
            </h2>
            <div className="space-y-3">
              {(contactConfig.faqs || []).map((faq) => (
                <div
                  key={faq.id}
                  className="p-4 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl space-y-1.5 text-xs"
                >
                  <div className="font-bold text-[#3B2B33]">{faq.question}</div>
                  <p className="text-[#8C7680] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右欄：線上意見反映與客服留言表單 */}
        <div className="lg:col-span-6 bg-white border border-[#F3DEE7] rounded-2xl p-6 sm:p-8 shadow-soft">
          <h2 className="text-base font-bold text-[#3B2B33] border-l-4 border-[#D94F7C] pl-2.5 mb-1">
            線上意見反映與客服留言單
          </h2>
          <p className="text-xs text-[#8C7680] mb-3">
            填寫後將直接同步至平台管理後台，管理員回覆後您可於下方留言板或透過信箱查看；也可以直接寄信到客服信箱 opelwu@muse.ai。
          </p>
          <p className="text-xs text-[#D94F7C] bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl px-3 py-2 mb-6 leading-relaxed">
            個資最小化提醒：只填處理問題需要的資料就好，請勿填寫密碼、身分證字號、銀行帳號或驗證碼；電話選填，不填也可以。
          </p>

          {submitMessage && (
            <div className="mb-5 p-3.5 text-xs bg-[#FFF9F6] border border-[#D94F7C] text-[#D94F7C] font-medium rounded-2xl">
              {submitMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-[#3B2B33] mb-1">
                  您的姓名 / 稱呼 <span className="text-[#D94F7C]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="例：吳先生 / 日貨小判"
                  className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#3B2B33] mb-1">
                  聯絡電話（選填，不填也可以）
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="例：0911-xxx-xxx"
                  className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-[#3B2B33] mb-1">
                  聯絡電子信箱 <span className="text-[#D94F7C]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
                />
              </div>
              <div>
                <label className="block font-bold text-[#3B2B33] mb-1">
                  反映與洽詢類別 <span className="text-[#D94F7C]">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    const next = e.target.value as FeedbackTicket['category'];
                    setCategory(next);
                    if (next === '檢舉違規與警政協查') setIsPublic(false);
                  }}
                  className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6]"
                >
                  {FEEDBACK_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-[#3B2B33] mb-1">
                留言主旨 <span className="text-[#D94F7C]">*</span>
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="例：商品刊登問題／訂單詢問（請勿填密碼或身分證字號）"
                className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#3B2B33] mb-1">
                詳細反映內容 <span className="text-[#D94F7C]">*</span>
              </label>
              <textarea
                rows={5}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="請寫：1) 問題說明 2) 訂單或商品連結（沒有可留空）3) 希望回覆方式（Email／站內留言板）。請勿填密碼、身分證字號、銀行帳號或驗證碼。"
                className="w-full px-3 py-2 border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
              />
            </div>

            <div className="p-3 bg-[#FFF9F6] border border-[#F3DEE7] rounded-2xl flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={category === '檢舉違規與警政協查' ? false : isPublic}
                  disabled={category === '檢舉違規與警政協查'}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="accent-[#D94F7C]"
                />
                <span className="text-[#3B2B33] font-medium">
                  {category === '檢舉違規與警政協查'
                    ? '檢舉留言一律私密處理，不會公開顯示'
                    : '公開顯示於下方「平台留言板」（預設不公開，勾選才公開）'}
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-xs font-bold tracking-wider rounded-2xl transition-colors disabled:opacity-50"
            >
              {submitting ? '正在傳送留言至管理後台...' : '確認送出意見反映留言'}
            </button>
          </form>
        </div>
      </div>

      {/* 底段：平台意見反映留言板與官方回覆紀錄 */}
      <section className="bg-white border border-[#F3DEE7] rounded-2xl p-6 sm:p-8 shadow-soft space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#F3DEE7] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#3B2B33] border-l-4 border-[#D94F7C] pl-2.5">
              平台意見反映留言板 ＆ 官方管理員回覆紀錄
            </h2>
            <p className="text-xs text-[#8C7680] mt-1">
              公開透明呈現買賣家常見諮詢與宇沛實業管理團隊之官方處理回覆（若為私密留言，可輸入您的完整 Email 查詢回覆）。
            </p>
          </div>
          <div className="w-full sm:w-72">
            <input
              type="text"
              value={boardSearch}
              onChange={(e) => setBoardSearch(e.target.value)}
              onBlur={handleBoardSearch}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleBoardSearch();
              }}
              placeholder="搜尋留言關鍵字或輸入您的 Email 查詢..."
              className="w-full px-3 py-2 text-xs border border-[#F3DEE7] bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-[#8C7680]">載入留言板紀錄中...</div>
        ) : visibleTickets.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#8C7680]">
            目前尚無符合條件之留言紀錄
          </div>
        ) : (
          <div className="space-y-4">
            {visibleTickets.map((t) => (
              <div
                key={t.id}
                className="p-5 bg-[#FFF9F6]/60 border border-[#F3DEE7] rounded-2xl space-y-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3DEE7] pb-2.5">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-[#3B2B33] text-white rounded-2xl">
                      {t.category}
                    </span>
                    {!t.isPublic && (
                      <span className="px-2 py-0.5 text-[10px] bg-[#8B7BC7] text-white rounded-2xl">
                        私密留言（本人檢視）
                      </span>
                    )}
                    <span className="font-bold text-[#3B2B33] text-sm">{t.subject}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-[11px] text-[#8C7680]">
                    <span>反映人：{t.name}</span>
                    <span>{new Date(t.createdAt).toLocaleDateString('zh-TW')}</span>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-2xl ${
                        t.status === 'replied'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {t.status === 'replied' ? '✓ 官方已回覆' : '⏳ 待管理員回覆'}
                    </span>
                  </div>
                </div>

                <div className="text-[#3B2B33] leading-relaxed whitespace-pre-line">
                  {t.content}
                </div>

                {t.adminReply && (
                  <div className="mt-3 p-4 bg-white border-l-4 border-[#D94F7C] border border-[#F3DEE7] rounded-2xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#D94F7C]">
                        ★ 宇沛實業・DUPE 平台管理團隊官方回覆：
                      </span>
                      {t.repliedAt && (
                        <span className="text-[10px] text-[#8C7680]">
                          回覆時間：{new Date(t.repliedAt).toLocaleString('zh-TW')}
                        </span>
                      )}
                    </div>
                    <p className="text-[#3B2B33] leading-relaxed whitespace-pre-line">
                      {t.adminReply}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
