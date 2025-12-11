import React from 'react';
import { NomadCafe } from '../types';

interface NomadCardProps {
  cafe: NomadCafe;
  index: number; // 用來產生隨機圖片
}

export const NomadCard: React.FC<NomadCardProps> = ({ cafe, index }) => {
  // 因為 Cafe Nomad 沒有提供圖片，我們使用 Picsum 產生隨機咖啡主題圖片
  const randomImage = `https://picsum.photos/400/300?coffee=${index + 100}`;

  // 輔助函式：產生星星評分
  const renderStars = (score: number, colorClass: string = "text-amber-400") => {
    // 確保分數在 0-5 之間
    const count = Math.min(Math.max(Math.round(score), 0), 5);
    return (
      <div className="flex text-xs tracking-tighter">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < count ? colorClass : "text-gray-200"}>★</span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg border border-coffee-100 transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* 圖片區塊 */}
      <div className="relative h-32 overflow-hidden bg-coffee-100">
        <img 
          src={randomImage} 
          alt={cafe.name} 
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
          <p className="text-white text-xs truncate font-mono">
            {cafe.mrt ? `🚇 ${cafe.mrt}` : ''}
          </p>
        </div>
      </div>

      {/* 內容區塊 */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
           <h3 className="text-base font-bold text-coffee-900 group-hover:text-amber-700 line-clamp-1">
            {cafe.name}
          </h3>
        </div>

        <p className="text-coffee-500 text-xs mb-3 line-clamp-1 flex items-center gap-1">
          <span className="text-amber-600">📍</span> {cafe.address}
        </p>

        {/* 評分指標 */}
        <div className="grid grid-cols-2 gap-2 mt-auto bg-coffee-50 rounded-lg p-2">
          <div className="flex flex-col items-center">
             <span className="text-[10px] text-coffee-500 font-bold mb-1">WIFI穩定</span>
             {renderStars(cafe.wifi)}
          </div>
          <div className="flex flex-col items-center border-l border-coffee-200">
             <span className="text-[10px] text-coffee-500 font-bold mb-1">座位舒適</span>
             {renderStars(cafe.seat)}
          </div>
        </div>

        {/* 按鈕 */}
        <div className="mt-4 pt-3 border-t border-coffee-100 flex justify-end">
          <a 
            href={cafe.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-bold text-amber-600 hover:text-amber-800 flex items-center gap-1 transition-colors"
          >
            查看詳情 →
          </a>
        </div>
      </div>
    </div>
  );
};