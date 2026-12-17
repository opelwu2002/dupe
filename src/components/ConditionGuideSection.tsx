import Link from 'next/link';

/**
 * 商品狀態六級分級說明（參考日本二手平台常見的六級分級與缺陷明示做法）。
 * 分級是賣家自填標示，不是平台鑑定；文案只引導誠實標示與交易前確認，
 * 不承諾平台介入交易、退款或瑕疵擔保。
 */
export const CONDITION_GRADES = [
  {
    grade: '全新',
    meaning: '未使用、未拆封（或原廠封膜完整），配件與包裝齊全。',
    selectLabel: '全新未拆 (New)；代購／預購品請選「全新代購／預購品」並寫明到貨方式',
  },
  {
    grade: '近全新',
    meaning: '僅拆檢、試穿或短暫試用，無明顯傷痕髒污，功能與配件完整。',
    selectLabel: '近全新・僅拆檢 (Like New)',
  },
  {
    grade: '良好',
    meaning: '使用過但保存良好，沒有明顯傷痕或髒污，不影響正常使用。',
    selectLabel: '二手保存良好 (Good)',
  },
  {
    grade: '普通',
    meaning: '正常使用中，稍有傷痕、髒污或褪色，功能正常。',
    selectLabel: '二手普通・稍有傷痕髒污 (Fair)',
  },
  {
    grade: '有使用痕跡',
    meaning: '傷痕、髒污、磨損等使用痕跡明顯，但仍可正常使用；痕跡位置要寫清楚。',
    selectLabel: '二手有正常使用痕跡 (Fair)',
  },
  {
    grade: '有缺陷需明示',
    meaning:
      '有破損、故障、缺件、維修史、異味等缺陷。不能只寫「二手」帶過，必須逐項寫明缺陷位置、程度與是否影響功能，並附缺陷特寫照片。',
    selectLabel: '有缺陷・需明示缺陷 (Defect)',
  },
] as const;

function gradeForCondition(condition?: string): string | null {
  if (!condition) return null;
  if (condition.includes('有缺陷')) return '有缺陷需明示';
  if (condition.includes('近全新')) return '近全新';
  if (condition.includes('全新')) return '全新';
  if (condition.includes('保存良好')) return '良好';
  if (condition.includes('普通')) return '普通';
  if (condition.includes('使用痕跡')) return '有使用痕跡';
  return null;
}

export default function ConditionGuideSection({
  variant = 'full',
  currentCondition,
}: {
  variant?: 'full' | 'seller' | 'buyer';
  currentCondition?: string;
}) {
  const currentGrade = gradeForCondition(currentCondition);

  return (
    <section
      aria-label="商品狀態分級說明"
      className="bg-white border border-[#F3DEE7] rounded-2xl p-5 space-y-4"
    >
      <div className="space-y-1.5">
        <h2 className="text-base font-bold text-[#3B2B33]">
          商品狀態分級：全新到有缺陷，六級一次看懂
        </h2>
        <p className="text-sm text-[#8C7680] leading-relaxed">
          {variant === 'buyer'
            ? '下面的分級是賣家刊登時自填的標示，不是平台鑑定。交易前請對照照片與商品說明，缺陷沒寫清楚就先問賣家，面交時再當面驗貨。'
            : '刊登時請依實品狀況誠實選級：拿不準就降一級，不要高估。分級寫得越準，買家越敢聯繫你，成交後也越少爭議。'}
        </p>
        {currentCondition && (
          <p className="text-xs text-[#3B2B33]">
            本商品賣家標示：<span className="font-bold text-[#D94F7C]">{currentCondition}</span>
            {currentGrade
              ? `（對應下方「${currentGrade}」級）`
              : '（老件／收藏品不代表狀況好，請逐項看說明與照片有沒有明示缺陷）'}
          </p>
        )}
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {CONDITION_GRADES.map((item, idx) => {
          const isCurrent = currentGrade === item.grade;
          return (
            <li
              key={item.grade}
              className={`rounded-2xl border p-3.5 space-y-1 ${
                isCurrent
                  ? 'border-[#D94F7C] bg-[#FFF9F6] ring-1 ring-[#D94F7C]'
                  : 'border-[#F3DEE7] bg-[#FFF9F6]/60'
              }`}
            >
              <p className="text-sm font-bold text-[#3B2B33]">
                <span className="text-[#D94F7C]">{idx + 1}.</span> {item.grade}
                {isCurrent && <span className="ml-2 text-[11px] text-[#D94F7C]">← 本商品標示</span>}
              </p>
              <p className="text-xs text-[#8C7680] leading-relaxed">{item.meaning}</p>
              {variant !== 'buyer' && (
                <p className="text-[11px] text-[#8C7680]">刊登時選：{item.selectLabel}</p>
              )}
            </li>
          );
        })}
      </ol>

      {variant !== 'buyer' && (
        <div className="text-xs text-[#8C7680] leading-relaxed space-y-1">
          <p className="font-bold text-[#3B2B33]">賣家明示清單（有就寫，沒有不用硬湊）</p>
          <ul className="list-disc pl-5 space-y-0.5">
            <li>缺陷位置與程度：刮痕、凹痕、破損、髒污、褪色，拍特寫並寫明在哪裡。</li>
            <li>功能狀態：是否影響使用、電池／耗材狀況、維修或拆修紀錄。</li>
            <li>配件與包裝：缺什麼、附什麼，寫清楚，不要讓買家自己猜。</li>
            <li>氣味與保存環境：菸味、霉味、寵物環境等，有就先說。</li>
          </ul>
        </div>
      )}

      {variant === 'buyer' && (
        <ul className="list-disc pl-5 text-xs text-[#8C7680] leading-relaxed space-y-0.5">
          <li>「有缺陷需明示」的商品，先看說明有沒有逐項寫缺陷位置、程度與是否影響功能，沒有就先問。</li>
          <li>照片與分級對不起來（例如標近全新卻有明顯刮痕），交易前先向賣家確認並保留對話紀錄。</li>
          <li>面交時當面檢查外觀、功能與配件，確認無誤再付款。</li>
        </ul>
      )}

      <p className="text-xs text-[#8C7680] leading-relaxed border-t border-[#F3DEE7] pt-3">
        狀況標示看不懂、或發現標示與實品不符？
        先保留商品頁截圖與對話紀錄並聯繫賣家確認；需要平台協助時，透過
        <Link href="/contact" className="text-[#D94F7C] font-medium underline">
          聯絡與檢舉頁面
        </Link>
        或寫信到{' '}
        <a
          href="mailto:opelwu@muse.ai?subject=%E3%80%90DUPE%E5%95%86%E5%93%81%E7%8B%80%E6%85%8B%E6%A8%99%E7%A4%BA%E3%80%91%E8%AB%8B%E5%8D%94%E5%8A%A9%E7%A2%BA%E8%AA%8D"
          className="text-[#D94F7C] font-medium underline"
        >
          opelwu@muse.ai
        </a>
        ，附上商品連結與問題描述，我們會協助確認。
      </p>
    </section>
  );
}
