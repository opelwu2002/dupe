'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const QUICK_PRICES = [1000, 5000, 10000, 30000];

/**
 * 0 抽成試算器：純前端計算，不呼叫任何 API。
 * 平台成交抽成固定 0%，賣家實拿 = 輸入的賣價。
 */
export default function FeeCalculator() {
  const [priceInput, setPriceInput] = useState('5000');

  const parsed = Math.max(0, Math.floor(Number(priceInput) || 0));
  const takeHome = parsed; // 0% 抽成：實拿 = 賣價
  const fee = 0;

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-white to-[#FDF2F6] border-2 border-[#D94F7C] rounded-3xl p-5 sm:p-6 shadow-soft">
      <div aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#F6C9DA] via-[#DCD2F7] to-[#BFE9D4]" />
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#3B2B33]">
            0 抽成試算器：賣多少，就拿多少
          </h2>
          <p className="text-xs text-[#8C7680] mt-1">
            DUPE 平台成交抽成 0%，沒有官方金流綁定。輸入賣價，馬上看到實拿金額。
          </p>
        </div>
        <Link
          href="/guide/no-fee"
          className="text-xs text-[#D94F7C] font-medium hover:underline whitespace-nowrap"
        >
          為什麼可以不抽成？ →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 items-end">
        <div>
          <label
            htmlFor="dupe-fee-price"
            className="block text-xs font-bold text-[#3B2B33] mb-1"
          >
            商品賣價（NT$）
          </label>
          <input
            id="dupe-fee-price"
            type="number"
            inputMode="numeric"
            min={0}
            value={priceInput}
            onChange={(e) => setPriceInput(e.target.value)}
            placeholder="例：5000"
            className="w-full px-3 py-2.5 text-lg font-bold border border-[#F3DEE7] rounded-2xl bg-[#FFF9F6] focus:bg-white focus:outline-none focus:border-[#D94F7C]"
          />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {QUICK_PRICES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriceInput(String(p))}
                className={`px-2.5 py-1 text-xs border rounded-2xl transition-colors ${
                  parsed === p
                    ? 'border-[#D94F7C] bg-[#FFF9F6] text-[#D94F7C] font-bold'
                    : 'border-[#F3DEE7] bg-white text-[#8C7680] hover:text-[#3B2B33]'
                }`}
              >
                NT$ {p.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#E4F5EB] border border-[#BFE9D4] rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#8C7680]">平台成交抽成</span>
            <span className="font-bold text-emerald-800">0%（NT$ {fee.toLocaleString()}）</span>
          </div>
          <div className="flex items-center justify-between border-t border-[#F3DEE7] pt-2">
            <span className="text-xs font-bold text-[#3B2B33]">賣家實拿</span>
            <span className="text-2xl font-bold text-[#D94F7C]">
              NT$ {takeHome.toLocaleString()}
            </span>
          </div>
          <p className="text-[11px] text-[#8C7680]">
            賣價 NT$ {parsed.toLocaleString()} − 抽成 NT$ 0 ＝ 實拿 NT${' '}
            {takeHome.toLocaleString()}。實際收款方式與運費由買賣雙方自行約定。
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-4">
        <Link
          href="/dashboard/products/new"
          className="px-4 py-2 bg-[#D94F7C] hover:bg-[#B93A66] text-white text-xs font-bold rounded-2xl"
        >
          + 免費刊登商品
        </Link>
        <Link
          href="/fee-calculator"
          className="px-4 py-2 border border-[#F3DEE7] bg-white text-xs font-medium rounded-2xl hover:text-[#D94F7C]"
        >
          看完整試算說明 →
        </Link>
      </div>
    </div>
  );
}
