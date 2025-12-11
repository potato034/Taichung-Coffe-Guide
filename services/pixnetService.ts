import { BlogArticle } from '../types';

// Pixnet 公開文章搜尋 API
const PIXNET_API_BASE = 'https://emma.pixnet.cc/blog/articles/search';
const KEYWORD = '台中咖啡廳';

/**
 * 從痞客邦 API 搜尋相關文章
 * @param page 頁碼
 */
export const fetchPixnetArticles = async (page: number = 1): Promise<BlogArticle[]> => {
  try {
    // 設定 API 參數
    const params = new URLSearchParams({
      format: 'json',
      key: KEYWORD,
      per_page: '6', // 限制回傳 6 筆，適合首頁版面
      page: String(page),
      content_filter: 'on', // 過濾敏感內容
      order: 'date' // 依日期新到舊排序
    });

    // 發送請求
    const response = await fetch(`${PIXNET_API_BASE}?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error('Pixnet API connection failed');
    }

    const data = await response.json();

    // 檢查回傳資料結構
    if (!data.articles || !Array.isArray(data.articles)) {
      return [];
    }

    // 將 API 資料轉換為我們網站使用的格式
    return data.articles.map((article: any) => ({
      id: article.id,
      title: article.title,
      link: article.link,
      // 嘗試抓取縮圖，若無則使用備用圖
      image: article.thumb || article.cover || 'https://picsum.photos/400/300?coffee=blog',
      author: article.user?.display_name || '部落客',
      authorAvatar: article.user?.avatar || '',
      date: new Date(article.public_at * 1000).toLocaleDateString(),
      // 去除 HTML 標籤後擷取前 60 字作為預覽
      preview: stripHtml(article.body || '').substring(0, 60) + '...',
      hit: article.info?.hit
    }));

  } catch (error) {
    console.warn("Pixnet API 連線問題 (可能是瀏覽器 CORS 限制)，切換至模擬資料模式", error);
    // 若 API 連線失敗 (常見於本地開發環境)，回傳假資料以確保版面完整
    return getMockBlogData();
  }
};

// 工具函式：移除 HTML 標籤，只保留純文字
const stripHtml = (html: string) => {
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
};

// 模擬資料：當 API 無法使用時顯示
const getMockBlogData = (): BlogArticle[] => [
  {
    id: '1',
    title: '[台中西區] 巷弄裡的老宅咖啡，享受午後靜謐時光',
    link: '#',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    author: '愛吃鬼小美',
    authorAvatar: '',
    date: '2024/05/18',
    preview: '這間位於西區巷弄裡的咖啡廳，保留了舊式建築的磨石子地板，搭配溫暖的黃光...',
    hit: '12,345'
  },
  {
    id: '2',
    title: '不限時咖啡廳推薦！插座多、WIFI快，工作讀書好去處',
    link: '#',
    author: '台中咖啡地圖',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    authorAvatar: '',
    date: '2024/05/15',
    preview: '今天要來介紹幾間適合帶著筆電工作一整天的咖啡廳，重點是完全不限時！',
    hit: '8,900'
  },
  {
    id: '3',
    title: '甜點控必收！這家的肉桂捲好吃到流淚',
    link: '#',
    author: '甜點偵探',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    authorAvatar: '',
    date: '2024/05/10',
    preview: '身為資深肉桂捲控，這家新開的咖啡廳絕對排得進我心中的前三名...',
    hit: '5,600'
  }
];