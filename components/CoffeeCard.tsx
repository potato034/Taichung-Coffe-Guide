import React from 'react';
import { CoffeeShop } from '../types';
import { Link } from 'react-router-dom';

interface CoffeeCardProps {
  shop: CoffeeShop;
}

export const CoffeeCard: React.FC<CoffeeCardProps> = ({ shop }) => {
  // 處理導航連結：
  // 1. 如果是網址 (http開頭)，直接使用
  // 2. 如果是座標 (如 24.123,120.456) 或地址，轉換為 Google Maps 導航連結 (daddr)
  const getMapLink = (input?: string) => {
    if (!input) return '#';
    if (input.startsWith('http')) return input;
    // 使用 daddr 參數觸發導航模式
    return `https://maps.google.com.tw/maps?daddr=${input}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-coffee-100 group flex flex-col h-full">
      {/* 圖片區域 */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={shop.imageUrl} 
          alt={shop.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* 左上角：評分標籤 */}
        {shop.rating && shop.rating !== 'N/A' && (
          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-coffee-800 shadow-sm flex items-center gap-1">
            <span className="text-amber-500 text-sm">★</span>
            {shop.rating}
          </div>
        )}

        {/* 右上角：地區標籤 */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-coffee-800 shadow-sm">
          {shop.district}
        </div>
      </div>

      {/* 內容區域 */}
      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-coffee-900 mb-2 group-hover:text-amber-700 transition-colors">
          {shop.name}
        </h2>
        <p className="text-coffee-600 text-sm line-clamp-2 mb-4 flex-grow">
          {shop.description}
        </p>
        
        {/* 底部按鈕區 */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-coffee-100">
          
          {/* 左側：社交與地圖圖示 */}
          <div className="flex gap-2">
            {shop.googleMapUrl && (
              <a 
                href={getMapLink(shop.googleMapUrl)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-colors"
                title="Google Maps 導航"
                onClick={(e) => e.stopPropagation()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
              </a>
            )}
            
            {shop.instagramUrl && (
              <a 
                href={shop.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-pink-50 text-pink-600 flex items-center justify-center hover:bg-pink-100 transition-colors"
                title="Instagram"
                onClick={(e) => e.stopPropagation()}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.281.11-.705.24-1.485.276-.843.038-1.096.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                </svg>
              </a>
            )}
          </div>

          <Link 
            to={`/shop/${shop.id}`}
            // 透過 state 傳遞 shop 資料，這樣詳情頁就不需要重新 fetch
            state={{ shop }}
            className="px-4 py-2 bg-coffee-800 text-white text-sm rounded-lg hover:bg-amber-700 active:scale-95 transition-all"
          >
            查看詳細
          </Link>
        </div>
      </div>
    </div>
  );
};