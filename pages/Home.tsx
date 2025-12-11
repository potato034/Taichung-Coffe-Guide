import React, { useEffect, useState, useMemo } from 'react';
import { fetchCoffeeShops, fetchNews } from '../services/sheetService';
import { fetchNomadCafes } from '../services/nomadService'; // 改用 Nomad Service
import { CoffeeShop, DistrictFilter, NewsItem, NomadCafe } from '../types';
import { CoffeeCard } from '../components/CoffeeCard';
import { FilterBar } from '../components/FilterBar';
import { NewsList } from '../components/NewsList';
import { NomadCard } from '../components/NomadCard'; // 改用 Nomad Card

export const Home: React.FC = () => {
  const [shops, setShops] = useState<CoffeeShop[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [nomadCafes, setNomadCafes] = useState<NomadCafe[]>([]); // 改為存放 Nomad 資料
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>(DistrictFilter.ALL);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // 初始化載入資料
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // 同時載入咖啡廳資料、新聞、與 Cafe Nomad 資料
        const [shopsData, newsData, nomadData] = await Promise.all([
          fetchCoffeeShops(),
          fetchNews(),
          fetchNomadCafes(12) // 抓取 12 筆 Cafe Nomad 資料
        ]);
        setShops(shopsData);
        setNews(newsData);
        setNomadCafes(nomadData);
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 根據選擇的地區和搜尋關鍵字過濾資料 (Sheet 資料)
  const filteredShops = useMemo(() => {
    return shops.filter(shop => {
      // 地區篩選
      const matchesDistrict = filter === DistrictFilter.ALL || shop.district === filter;
      
      // 關鍵字搜尋 (不分大小寫)
      const term = searchTerm.toLowerCase();
      const matchesSearch = 
        searchTerm === '' || 
        shop.name.toLowerCase().includes(term) ||
        shop.description.toLowerCase().includes(term) ||
        (shop.address && shop.address.toLowerCase().includes(term));

      return matchesDistrict && matchesSearch;
    });
  }, [shops, filter, searchTerm]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 標題區 */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-coffee-900 mb-4">
          探索台中的美好咖啡
        </h1>
        <p className="text-coffee-600 max-w-2xl mx-auto">
          從老宅改建的文青店，到現代極簡的職人手沖。我們為您整理了台中市各區最值得一訪的咖啡廳。
        </p>
      </div>

      {/* 最新消息區塊 */}
      {!loading && news.length > 0 && (
        <NewsList news={news} />
      )}

      {/* 搜尋欄 */}
      <div className="max-w-lg mx-auto mb-6 px-2">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-coffee-400 group-focus-within:text-amber-600 transition-colors" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-3 border border-coffee-200 rounded-full leading-5 bg-white placeholder-coffee-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm transition-all text-coffee-800"
            placeholder="搜尋店名、地址或關鍵字..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 篩選器 */}
      <div className="mb-8 flex justify-center sticky top-20 z-40 py-2">
        <div className="bg-coffee-50/90 backdrop-blur-sm p-1 rounded-full shadow-sm inline-block">
           <FilterBar currentFilter={filter} onFilterChange={setFilter} />
        </div>
      </div>

      {/* Google Sheet 咖啡廳列表內容 */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-2xl h-80 animate-pulse shadow-sm"></div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredShops.map((shop) => (
              <CoffeeCard key={shop.id} shop={shop} />
            ))}
          </div>

          {filteredShops.length === 0 && (
            <div className="text-center py-20 text-coffee-500">
              <p className="text-lg">
                {searchTerm ? `找不到與「${searchTerm}」相關的咖啡廳。` : '這個地區目前還沒有收錄的咖啡廳。'}
              </p>
              <button 
                onClick={() => {
                  setFilter(DistrictFilter.ALL);
                  setSearchTerm('');
                }}
                className="mt-4 text-amber-700 underline hover:text-amber-800"
              >
                清除所有篩選條件
              </button>
            </div>
          )}
        </>
      )}

      {/* 
          =========================================
          分隔線與 Cafe Nomad 資料區塊 (置於頁面底部)
          =========================================
      */}
      {!loading && nomadCafes.length > 0 && (
        <div id="nomad-section" className="mt-20">
          
          {/* 精緻的分隔線設計 */}
          <div className="relative mb-12">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-coffee-200"></div>
            </div>
            <div className="relative flex justify-center">
              <div className="bg-coffee-50 px-4 flex items-center gap-2">
                <span className="text-amber-700 text-xl">☕</span>
                <span className="text-lg font-bold text-coffee-600 tracking-wider">
                  Cafe Nomad 職人資料庫
                </span>
                <span className="text-amber-700 text-xl">☕</span>
              </div>
            </div>
          </div>

          {/* Cafe Nomad 列表 */}
          <div className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-coffee-900 mb-2">尋找適合工作的角落</h2>
              <p className="text-coffee-600 text-sm">
                資料來源：Cafe Nomad - 整合 Wifi 穩定度與插座資訊
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {nomadCafes.map((cafe, index) => (
                <NomadCard key={cafe.id} cafe={cafe} index={index} />
              ))}
            </div>
            
            <div className="text-center mt-8">
              <a 
                href="https://cafenomad.tw/taichung" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-6 py-2 border border-coffee-300 rounded-full text-coffee-600 hover:bg-white hover:border-amber-500 hover:text-amber-700 transition-all text-sm font-medium"
              >
                前往 Cafe Nomad 查看完整地圖 →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};