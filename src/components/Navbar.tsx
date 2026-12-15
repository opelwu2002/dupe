'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { User } from '@supabase/supabase-js';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  const displayName =
    user?.user_metadata?.full_name || user?.email?.split('@')[0] || '實名會員';

  return (
    <header className="border-b border-[#F3DEE7] bg-white sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link className="flex items-baseline space-x-2" href="/">
          <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-[#D94F7C] to-[#8B7BC7] bg-clip-text text-transparent">
            DUPE
          </span>
          <span className="text-sm font-medium tracking-tight text-[#3B2B33]">嘟屁</span>
          <span aria-hidden className="text-sm text-[#D94F7C]">
            ♥
          </span>
          <span className="hidden lg:inline-block text-[11px] text-[#8C7680] pl-2">
            首頁拍賣看板
          </span>
        </Link>

        <nav className="flex items-center space-x-2.5 sm:space-x-3.5 text-xs">
          <Link
            className="text-[#3B2B33] hover:text-[#D94F7C] font-medium transition-colors"
            href="/"
          >
            逛街首頁
          </Link>
          <Link
            className="text-[#D94F7C] hover:text-[#B93A66] font-bold transition-colors"
            href="/become-seller"
          >
            ♥ 成為賣家
          </Link>
          <Link
            className="text-[#3B2B33] hover:text-[#D94F7C] font-medium transition-colors"
            href="/contact"
          >
            與我們聯絡
          </Link>
          {user && (
            <Link
              className="text-[#8C7680] hover:text-[#3B2B33] transition-colors"
              href="/admin"
            >
              管理後台
            </Link>
          )}

          {user ? (
            <div className="flex items-center space-x-2 pl-1 border-l border-[#F3DEE7]">
              <Link
                className="hidden sm:inline-block text-[#3B2B33] hover:text-[#D94F7C] font-medium"
                href="/dashboard/store?tab=profile"
                title="檢視或修改買賣家通用實名會員資料"
              >
                您好，{displayName}
              </Link>
              <Link
                className="px-3 py-1.5 border border-[#3B2B33] bg-[#FFF9F6] hover:bg-white text-[#3B2B33] font-bold rounded-2xl transition-colors"
                href="/dashboard/store"
              >
                賣家中心
              </Link>
              <Link
                className="px-3 py-1.5 bg-[#D94F7C] hover:bg-[#B93A66] text-white rounded-2xl font-medium transition-colors"
                href="/dashboard/products/new"
              >
                刊登商品
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-[#8C7680] hover:text-[#D94F7C] underline underline-offset-4"
              >
                登出
              </button>
            </div>
          ) : (
            <Link
              className="px-4 py-1.5 bg-[#D94F7C] hover:bg-[#B93A66] text-white rounded-2xl font-medium transition-colors"
              href="/auth"
            >
              登入 / 註冊
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
