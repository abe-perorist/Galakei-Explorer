'use client';

import { useState } from 'react';
import { Stage, Entry, getStageById } from '@/lib/stages';
import AdModal from './AdModal';

export default function GameStage() {
  const [currentStageId, setCurrentStageId] = useState<number>(1);
  const [isAdModalOpen, setIsAdModalOpen] = useState<boolean>(false);

  const currentStage = getStageById(currentStageId);

  const handleEntryClick = async (entry: Entry) => {
    if (entry.isCorrect) {
      // 正解の場合、次のステージに進む
      if (entry.nextStageId) {
        setCurrentStageId(entry.nextStageId);
      }
    } else {
      // 間違いの場合、カウンターを更新して広告を表示
      try {
        await fetch('/api/miss-click-counter', {
          method: 'POST',
        });
      } catch (error) {
        console.error('Failed to update miss click counter:', error);
      }
      
      // 広告モーダルを表示
      setIsAdModalOpen(true);
    }
  };

  const handleAdModalClose = () => {
    setIsAdModalOpen(false);
  };

  if (!currentStage) {
    return (
      <div className="min-h-screen bg-galakei-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-serif text-galakei-text">
            エラー: ステージが見つかりません
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-galakei-bg">
      <div className="max-w-2xl mx-auto p-6">
        {/* ステージ情報 */}
        <div className="bg-white border-2 border-galakei-border p-6 mb-6 text-center">
          <h2 className="text-xl font-serif font-bold text-galakei-text mb-3">
            {currentStage.title}
          </h2>
          <p className="text-sm text-galakei-text leading-relaxed">
            {currentStage.description}
          </p>
        </div>

        {/* 選択肢 */}
        <div className="space-y-3">
          {currentStage.entries.map((entry) => (
            <button
              key={entry.id}
              onClick={() => handleEntryClick(entry)}
              className="w-full bg-white border-2 border-galakei-border p-4 text-left hover:bg-galakei-hover hover:text-white transition-colors duration-200"
            >
              <div className="text-sm font-serif">
                {entry.text}
              </div>
            </button>
          ))}
        </div>

        {/* ステージ進行状況 */}
        <div className="mt-8 text-center">
          <div className="text-xs text-galakei-text">
            ステージ {currentStageId} / 6
          </div>
          <div className="w-full bg-galakei-border h-2 mt-2">
            <div 
              className="bg-galakei-link h-full transition-all duration-300"
              style={{ width: `${(currentStageId / 6) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* 広告モーダル */}
      <AdModal isOpen={isAdModalOpen} onClose={handleAdModalClose} />
    </div>
  );
}
