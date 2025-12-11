import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom';
import { CoffeeShop } from '../types';
import { fetchCoffeeShops } from '../services/sheetService';
import { getAiRecommendation, getDistrictGuide } from '../services/geminiService';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  
  // 嘗試從 location state 獲取資料 (如果是從首頁點進來的)
  const [shop, setShop] = useState<CoffeeShop | null>(location.state?.shop || null);
  const [loading, setLoading] = useState(!location.state?.shop);
  
  // AI 狀態
  const [aiComment, setAiComment] = useState<string>("");
  const [aiGuide, setAiGuide] = useState<string>("");
  const [loadingAi, setLoadingAi] = useState(false);
  const [loadingGuide, setLoadingGuide] = useState(false);
  
  // 如果沒有 state (例如直接輸入網址)，則重新抓取資料
  useEffect(() => {
    if (!shop) {
      const loadShop = async () => {
        const allShops = await fetchCoffeeShops();
        const found = allShops.find(s => s.id === id);
        if (found) {
          setShop(found);
        } else {
          // 找不到則回首頁
          navigate('/');
        }
        setLoading(false);
      };
      loadShop();
    }
  }, [id, shop, navigate]);

  // 觸發 AI 評論功能
  const handleAskAi = async () => {
    if (!shop) return;
    setLoadingAi(true);
    try {
        const comment = await getAiRecommendation(shop);
        setAiComment(comment);
    } catch (e) {
        setAiComment("AI 目前忙碌中，請稍後再試。");
    }
    setLoadingAi(false);
  };

  // 觸發 AI 週邊導覽
  const handleAskGuide = async () => {
    if (!shop) return;
    setLoadingGuide(true);
    try {
        const guide = await getDistrictGuide(shop.district);
        setAiGuide(guide);
    } catch (e) {
        setAiGuide("AI 目前忙碌中，請稍後再試。");
    }
    setLoadingGuide(false);
  };

  if (loading || !shop) {
    return <div className="min-h-screen flex items-center justify-center">載入中...</div>;
  }

  // ★ 修正重點 1: 加上反引號 (`) 才能正確使用 ${} 變數
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(shop.address || shop.name)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const getMapLink = (input?: string) => {
    if (!input) return '#';
    if (input.startsWith('http')) return input;
    // ★ 修正重點 1: 這裡也要加上反引號
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(input)}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-20">
      <Link to="/" className="inline-flex items-center text-coffee-600 hover:text-amber-700 mb-6 transition-colors">
        ← 返回列表
      </Link>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-coffee-100">
        {/* 圖片區塊 */}
        <div className="h-64 sm:h-96 w-full relative">
          <img 
            src={shop.imageUrl || "https://placehold.co/600x400?text=No+Image"} 
            alt={shop.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="p-8 text-white w-full">
              <span className="bg-amber-600 text-xs font-bold px-2 py-1 rounded mb-2 inline-block">
                {shop.district}
              </span>
              <h1 className="text-4xl font-bold shadow-black drop-shadow-lg mb-2">{shop.name}</h1>
              <p className="text-white/90 text-sm">📍 {shop.address}</p>
            </div>
          </div>
        </div>

        {/* 內容區塊 */}
        <div className="p-8">
            
            {/* 外部連結按鈕 */}
            <div className="flex flex-wrap gap-3 mb-8">
              <a 
                href={getMapLink(shop.googleMapUrl || shop.address)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium transition-all shadow-md active:scale-95"
              >
                🗺️ Google Maps 導航
              </a>
              
              {shop.instagramUrl && (
                <a 
                  href={shop.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-5 py-3 rounded-xl font-medium transition-all shadow-md active:scale-95"
                >
                  📷 Instagram
                </a>
              )}
            </div>

            <hr className="my-8 border-gray-100"/>

            {/* ★ 修正重點 3: 這裡是你原本遺漏的 AI 功能區塊 */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* AI 推薦按鈕與結果 */}
                <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                    <h3 className="font-bold text-amber-900 mb-2">🤖 AI 咖啡師點評</h3>
                    <p className="text-sm text-amber-700 mb-4">讓 AI 根據店家特色，推薦你必點的飲品或餐點。</p>
                    
                    {!aiComment ? (
                        <button 
                            onClick={handleAskAi}
                            disabled={loadingAi}
                            className="w-full py-2 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded-lg font-bold transition-colors disabled:opacity-50"
                        >
                            {loadingAi ? "AI 思考中..." : "✨ 產生推薦點評"}
                        </button>
                    ) : (
                        <div className="bg-white p-4 rounded-xl text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                            {aiComment}
                        </div>
                    )}
                </div>

                {/* AI 導覽按鈕與結果 */}
                <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                    <h3 className="font-bold text-green-900 mb-2">🌳 {shop.district} 週邊導覽</h3>
                    <p className="text-sm text-green-700 mb-4">喝完咖啡去哪晃晃？讓 AI 告訴你附近的景點。</p>
                    
                    {!aiGuide ? (
                        <button 
                            onClick={handleAskGuide}
                            disabled={loadingGuide}
                            className="w-full py-2 bg-green-200 hover:bg-green-300 text-green-900 rounded-lg font-bold transition-colors disabled:opacity-50"
                        >
                            {loadingGuide ? "AI 規劃中..." : "🗺️ 查詢週邊景點"}
                        </button>
                    ) : (
                        <div className="bg-white p-4 rounded-xl text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                            {aiGuide}
                        </div>
                    )}
                </div>
            </div>

            {/* ★ 修正重點 3: 這裡是你原本遺漏的地圖嵌入 */}
            <div className="rounded-xl overflow-hidden shadow-inner border border-gray-200 h-64 w-full">
                <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={mapEmbedUrl}
                    title="Google Map"
                ></iframe>
            </div>

        </div>
      </div>
    </div>
  );
};