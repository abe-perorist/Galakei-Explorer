'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [missClickCount, setMissClickCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 5秒ごとにカウンターを更新
  useEffect(() => {
    const fetchMissClickCount = async () => {
      try {
        const response = await fetch('/api/miss-click-counter');
        const data = await response.json();
        if (data.success) {
          setMissClickCount(data.count);
        }
      } catch (error) {
        console.error('Failed to fetch miss click count:', error);
      } finally {
        setIsLoading(false);
      }
    };

    // 初回読み込み
    fetchMissClickCount();

    // 5秒ごとに更新
    const interval = setInterval(fetchMissClickCount, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-galakei-bg border-b-2 border-galakei-border p-4 text-center">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-serif font-bold text-galakei-text mb-2">
          🏠 ガラケー探索ゲーム
        </h1>
        <div className="text-sm text-galakei-text">
          {isLoading ? (
            <span>読み込み中...</span>
          ) : (
            <span>
              ⚠️みんな、現在<span className="font-bold text-red-600">{missClickCount}</span>回も間違えすぎだよ！😭
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
