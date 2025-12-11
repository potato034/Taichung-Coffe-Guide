import React, { useEffect, useState } from 'react';
import { fetchUserRecommendations } from '../services/sheetService';
import { CoffeeShop } from '../types';
import { CoffeeCard } from '../components/CoffeeCard';
import { Link } from 'react-router-dom';

export const UserRecommends: React.FC = () => {
  const [shops, setShops] = useState<CoffeeShop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchUserRecommendations();
      setShops(data);
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 標題區 */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-coffee-900 mb-4 flex items-center justify-center gap-2">
          <span>💖</span> 網友私藏口袋名單
        </h1>
        <p className="text-coffee-600 max-w-2xl mx-auto">
          這裡匯集了大家填寫表單推薦的優質咖啡廳。
          <br/>
          發現了遺珠之憾嗎？
          <Link to="/recommend" className="text-amber-700 font-bold hover:underline ml-1">
            趕快來推薦！
          </Link>
        </p>
      </div>

      {/* 列表內容 */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl h-80 animate-pulse shadow-sm border border-coffee-100">
               <div className="h-48 bg-gray-200 w-full"></div>
               <div className="p-4 space-y-3">
                 <div className="h-6 bg-gray-200 w-3/4 rounded"></div>
                 <div className="h-4 bg-gray-200 w-full rounded"></div>
               </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {shops.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {shops.map((shop) => (
                <CoffeeCard key={shop.id} shop={shop} />
              ))}
            </div>
          ) : (
             <div className="text-center py-20 bg-white rounded-3xl border border-coffee-100 shadow-sm">
              <span className="text-6xl mb-4 block">📭</span>
              <h3 className="text-xl font-bold text-coffee-800 mb-2">目前還沒有網友推薦</h3>
              <p className="text-coffee-600 mb-6">這份名單目前是空的，快來成為第一個推薦人吧！</p>
              <Link 
                to="/recommend"
                className="inline-block bg-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-200"
              >
                立即填寫推薦表單
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
};