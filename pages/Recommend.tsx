import React from 'react';

export const Recommend: React.FC = () => {
  // ★★★ 請將您的 Google 表單網址貼在這裡 ★★★
  // 1. 建立 Google 表單
  // 2. 點擊右上角「傳送」 -> 選擇「< >」嵌入符號
  // 3. 複製 src="..." 裡面的網址
  // 範例：https://docs.google.com/forms/d/e/1FAIpQLSf.../viewform?embedded=true
  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdx3vMlpOV4z7nm3CRZlYI8_tyBEr941roGXecXAsHErVIajQ/viewform?embedded=true";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-coffee-900 mb-2">推薦好咖啡</h1>
        <p className="text-coffee-600">
          發現了一家超棒的隱藏好店嗎？填寫下方表單告訴我們，讓更多人知道！
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-coffee-100 overflow-hidden">
        {GOOGLE_FORM_URL.includes("YOUR_FORM_ID_HERE") ? (
          <div className="p-10 text-center text-coffee-600 bg-amber-50">
            <p className="font-bold text-lg mb-2">⚠️ 尚未設定 Google 表單</p>
            <p>請前往 <code>src/pages/Recommend.tsx</code></p>
            <p>將 <code>GOOGLE_FORM_URL</code> 替換為您的 Google 表單嵌入網址。</p>
          </div>
        ) : (
          <iframe 
            src={GOOGLE_FORM_URL} 
            width="100%" 
            height="1200" 
            frameBorder="0" 
            marginHeight={0} 
            marginWidth={0}
            className="w-full bg-white"
            title="推薦咖啡廳表單"
          >
            載入中...
          </iframe>
        )}
      </div>
      
      <div className="text-center mt-6">
        <a href="/" className="text-coffee-600 hover:text-amber-700 font-medium underline">
          ← 返回首頁
        </a>
      </div>
    </div>
  );
};