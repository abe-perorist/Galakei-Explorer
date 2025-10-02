'use client';

import { useEffect, useState } from 'react';

interface AdModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdModal({ isOpen, onClose }: AdModalProps) {
  const [countdown, setCountdown] = useState<number>(5);

  useEffect(() => {
    if (!isOpen) return;

    // カウントダウンを開始
    setCountdown(5);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white border-4 border-galakei-border p-8 max-w-md mx-4 text-center">
        <div className="mb-6">
          <h2 className="text-2xl font-serif font-bold text-galakei-text mb-4">
            📢 広告
          </h2>
          <div className="bg-galakei-bg border-2 border-galakei-border p-6 mb-4">
            <div className="text-lg font-serif text-galakei-text mb-2">
              🎮 新しいゲームアプリ
            </div>
            <div className="text-sm text-galakei-text mb-4">
              今すぐダウンロードして、もっと楽しいゲームをプレイしよう！
            </div>
            <div className="bg-galakei-link text-white p-2 text-sm font-serif">
              📱 ダウンロードはこちら
            </div>
          </div>
        </div>
        
        <div className="text-sm text-galakei-text">
          <div className="mb-2">
            広告はあと <span className="font-bold text-red-600">{countdown}</span> 秒で終了します
          </div>
          <div className="text-xs text-gray-600">
            ※ この広告は間違った選択をした際に表示されます
          </div>
        </div>
      </div>
    </div>
  );
}
