import { CoffeeShop, NewsItem } from '../types';

// ★★★ 請將您的 Google Sheet ID 貼在這裡 ★★★
// 從網址列複製：https://docs.google.com/spreadsheets/d/{ 這裡就是 ID }/edit
const SHEET_ID = "1AFxwJum4D9emUSnkd1o20vE-KME4s09gsMWUwWLPeXo"; 

// ★★★ 請確認您的工作表名稱 (Tab Name) ★★★
// Google Sheet 下方分頁的名稱必須完全一致
const COFFEE_SHEET_NAME = "咖啡廳資訊"; // 存放咖啡廳資料的分頁 (預設通常是 "工作表1")
const NEWS_SHEET_NAME = "最新消息";   // 存放最新消息的分頁
const USER_REC_SHEET_NAME = "推薦申請"; // ★ 修改：存放 Google 表單回應的分頁名稱

/**
 * 產生 Google Visualization API 的查詢 URL
 */
const getSheetUrl = (sheetName: string) => 
  `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?sheet=${encodeURIComponent(sheetName)}`;

/**
 * 通用的 Sheet 讀取與解析函式
 */
const fetchSheetRows = async (sheetName: string) => {
  const response = await fetch(getSheetUrl(sheetName));
  if (!response.ok) {
    throw new Error(`Failed to fetch sheet: ${sheetName}`);
  }
  
  const text = await response.text();
  // 解析 JSONP 格式
  // Google Sheet 回傳的格式是: /*O_o*/ google.visualization.Query.setResponse({...});
  // 我們需要切除前後的字串來取得純 JSON
  const jsonString = text.substring(47).slice(0, -2);
  const json = JSON.parse(jsonString);
  return json.table.rows || [];
};

/**
 * 從 Google Sheet 抓取咖啡廳資料
 */
export const fetchCoffeeShops = async (): Promise<CoffeeShop[]> => {
  try {
    const rows = await fetchSheetRows(COFFEE_SHEET_NAME);
    
    const shops: CoffeeShop[] = rows.map((row: any) => {
      const c = row.c;
      const getValue = (index: number) => {
        const cell = c[index];
        if (!cell) return "";
        return cell.f ? cell.f : (cell.v ? String(cell.v) : "");
      };

      return {
        id:          getValue(0) || crypto.randomUUID(),
        name:        getValue(1) || "未命名咖啡廳",
        description: getValue(2) || "暫無介紹",
        imageUrl:    getValue(3) || "https://picsum.photos/400/300?coffee",
        address:     getValue(4) || "台中市",
        district:    getValue(5) || "未分類",
        googleMapUrl: getValue(6),
        instagramUrl: getValue(7),
        rating:      getValue(8) || "N/A",
        price:       "店內洽詢",
      };
    }).filter(shop => {
      return shop.name !== '店名' && 
             shop.name !== '未命名咖啡廳' && 
             shop.name.trim() !== '';
    });

    if (shops.length === 0) return getMockData();
    return shops;

  } catch (error) {
    console.warn("無法讀取咖啡廳 Sheet，切換至測試資料模式。", error);
    return getMockData();
  }
};

/**
 * 從 Google Sheet 抓取「網友推薦」資料 (來源分頁：推薦申請)
 * 假設欄位順序對應 Google 表單 (包含時間戳記)
 * A:時間戳記 | B:店名 | C:簡介 | D:圖片 | E:地址 | F:地區 | G:地圖 | H:IG | I:評分
 */
export const fetchUserRecommendations = async (): Promise<CoffeeShop[]> => {
  try {
    const rows = await fetchSheetRows(USER_REC_SHEET_NAME);

    const shops: CoffeeShop[] = rows.map((row: any) => {
      const c = row.c;
      const getValue = (index: number) => {
        const cell = c[index];
        if (!cell) return "";
        return cell.f ? cell.f : (cell.v ? String(cell.v) : "");
      };

      // 注意：Google 表單第一欄通常是「時間戳記」，所以資料從 index 1 開始
      return {
        id:          crypto.randomUUID(), // 表單沒有 ID，自動產生
        name:        getValue(1) || "網友推薦店家",
        description: getValue(2) || "網友熱情推薦",
        imageUrl:    getValue(3) || "https://picsum.photos/400/300?coffee",
        address:     getValue(4) || "",
        district:    getValue(5) || "其他",
        googleMapUrl: getValue(6),
        instagramUrl: getValue(7),
        rating:      getValue(8) || "N/A",
        price:       "店內洽詢",
      };
    }).filter(shop => {
      // 過濾掉標題列 (假設第二欄是店名)
      return shop.name !== '店名' && shop.name.trim() !== '';
    });

    return shops;
  } catch (error) {
    console.warn(`無法讀取 ${USER_REC_SHEET_NAME}，可能是分頁尚未建立。`, error);
    return []; // 回傳空陣列，讓頁面顯示無資料狀態
  }
};

/**
 * 從 Google Sheet 抓取最新消息
 */
export const fetchNews = async (): Promise<NewsItem[]> => {
  try {
    const rows = await fetchSheetRows(NEWS_SHEET_NAME);

    if (rows.length === 0) return getMockNews();

    return rows.map((row: any) => {
      const c = row.c;
      const getValue = (index: number) => {
        const cell = c[index];
        if (!cell) return "";
        return cell.f ? cell.f : (cell.v ? String(cell.v) : "");
      };

      return {
        id: crypto.randomUUID(),
        date: getValue(0) || new Date().toLocaleDateString(),
        title: getValue(1) || "無標題",
        content: getValue(2) || "",
        tag: getValue(3) || "公告"
      };
    }).filter(item => {
      return item.date !== '日期' && item.title !== '標題';
    });

  } catch (error) {
    console.warn("無法讀取新聞 Sheet", error);
    return getMockNews();
  }
};

// 咖啡廳 模擬資料
function getMockData(): CoffeeShop[] {
  return [
    {
      id: "1",
      name: "The Factory Mojocoffee",
      district: "西區",
      description: "台中精誠商圈的經典咖啡店，工業風格設計，自家烘焙豆。",
      price: "$150-300",
      imageUrl: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: "4.8",
      address: "台中市西區精誠六街22號",
      googleMapUrl: "24.155,120.655",
      instagramUrl: "https://instagram.com"
    },
    {
      id: "2",
      name: "Coffee Stopover",
      district: "西區",
      description: "專注於咖啡本質的店家，可以像選酒一樣選擇不同焙度的豆子。",
      price: "$120-250",
      imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: "4.9",
      address: "台中市西區民權路217巷24號"
    },
    {
      id: "3",
      name: "Tamp Temper Taichung",
      district: "西區",
      description: "小巧精緻的職人咖啡，手沖與義式都極具水準。",
      price: "$100-200",
      imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: "4.7",
      address: "台中市西區民權路286號"
    },
    {
      id: "4",
      name: "KafeD 德式咖啡",
      district: "南屯區",
      description: "寬敞明亮的空間，主打年輪蛋糕與德式精品咖啡。",
      price: "$200-400",
      imageUrl: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: "4.5",
      address: "台中市南屯區大進街382號"
    }
  ];
}

// 新聞 模擬資料
function getMockNews(): NewsItem[] {
  return [
    {
      id: '1',
      date: '2024.05.20',
      title: '☕ (範例) 請在 Google Sheet 建立「最新消息」工作表',
      content: '目前顯示的是範例資料。請在您的 Google Sheet 新增一個名為「最新消息」的分頁，並依序填入：日期、標題、內容、標籤。',
      tag: '系統提示'
    },
    {
      id: '2',
      date: '2024.05.15',
      title: '🎉 網站全新改版上線',
      content: '我們更新了介面設計，並加入了 AI 智慧導覽功能，現在你可以詢問 AI 喝完咖啡去哪玩囉！',
      tag: '公告'
    }
  ];
}