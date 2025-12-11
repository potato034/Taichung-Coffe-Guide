
// 定義咖啡廳的資料結構
// 對應 Google Sheet 的欄位
export interface CoffeeShop {
  id: string;
  name: string;       // 店名
  district: string;   // 地區 (e.g., 西區, 北屯區)
  description: string; // 簡介
  price: string;      // 價格區間
  imageUrl: string;   // 圖片連結
  rating?: string;    // 評分 (可選)
  address?: string;   // 地址 (可選)
  googleMapUrl?: string; // Google Maps 連結
  instagramUrl?: string; // Instagram 連結
}

// 定義最新消息的資料結構
export interface NewsItem {
  id: string;
  date: string;
  title: string;
  content: string;
  tag?: string; // 例如：活動、新店、公告
}

// 定義 Cafe Nomad 資料結構
export interface NomadCafe {
  id: string;
  name: string;
  city: string;
  wifi: number;      // Wifi 穩定度 (0-5)
  seat: number;      // 座位多寡 (0-5)
  quiet: number;     // 安靜程度 (0-5)
  tasty: number;     // 咖啡好喝 (0-5)
  cheap: number;     // 價格便宜 (0-5)
  music: number;     // 裝潢音樂 (0-5)
  url: string;       // 官網連結
  address: string;
  latitude: string;
  longitude: string;
  limited_time?: string; // 是否限時
  socket?: string;       // 插座多寡
  standing_desk?: string;// 是否有站位
  mrt?: string;          // 捷運站
  open_time?: string;    // 營業時間
}

// 定義部落格文章的資料結構
export interface BlogArticle {
  id: string;
  title: string;
  link: string;
  image: string;
  author: string;
  authorAvatar: string;
  date: string;
  preview: string;
  hit?: string;
}

// 用於篩選的地區 Enum
export enum DistrictFilter {
  ALL = '全部地區',
  WEST = '西區',
  CENTRAL = '中區',
  NORTH = '北區',
  SOUTH = '南區',
  XITUN = '西屯區',
  NANTUN = '南屯區'
}