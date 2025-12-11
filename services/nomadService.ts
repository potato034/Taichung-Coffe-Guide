import { NomadCafe } from '../types';

const API_URL = "https://cafenomad.tw/api/v1.2/cafes/taichung";

/**
 * 從 Cafe Nomad API 取得台中咖啡廳列表
 * 預設只回傳前 12 筆資料以免頁面過長
 */
export const fetchNomadCafes = async (limit: number = 12): Promise<NomadCafe[]> => {
  try {
    // 嘗試使用 CORS Proxy 繞過瀏覽器跨域限制
    // 這裡使用 corsproxy.io 作為代理
    const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(API_URL)}`;
    
    const response = await fetch(proxyUrl);
    if (!response.ok) {
      throw new Error("Cafe Nomad API connection failed via proxy");
    }
    
    // Cafe Nomad 直接回傳陣列
    const data = await response.json();
    
    if (!Array.isArray(data)) {
        throw new Error("Invalid API response format");
    }
    
    // 簡單過濾掉沒有名字的資料，並取前 limit 筆
    return data
      .filter((shop: any) => shop.name && shop.address)
      .slice(0, limit);
      
  } catch (error) {
    console.warn("Cafe Nomad API 連線受阻 (CORS/Network)，切換至模擬資料模式:", error);
    // 回傳模擬資料，確保頁面有內容可以顯示
    return getMockNomadData();
  }
};

/**
 * 模擬資料：當 API 無法連線時使用的備案
 */
function getMockNomadData(): NomadCafe[] {
  return [
    {
      id: "mock-1",
      name: "Coffee Stopover",
      city: "taichung",
      wifi: 5,
      seat: 4,
      quiet: 3,
      tasty: 5,
      cheap: 4,
      music: 4,
      url: "https://www.facebook.com/CoffeeStopover",
      address: "台中市西區民權路217巷24號",
      latitude: "24.149",
      longitude: "120.669",
      mrt: ""
    },
    {
      id: "mock-2",
      name: "The Factory Mojocoffee",
      city: "taichung",
      wifi: 4,
      seat: 4,
      quiet: 4,
      tasty: 5,
      cheap: 3,
      music: 5,
      url: "http://www.mojocoffee.com.tw/",
      address: "台中市西區精誠六街22號",
      latitude: "24.156",
      longitude: "120.656",
      mrt: ""
    },
    {
      id: "mock-3",
      name: "Hausinc Cafe",
      city: "taichung",
      wifi: 5,
      seat: 4,
      quiet: 3,
      tasty: 4.5,
      cheap: 3,
      music: 4,
      url: "https://www.facebook.com/hausinc",
      address: "台中市北區忠太西路39號",
      latitude: "24.163",
      longitude: "120.672",
      mrt: ""
    },
    {
      id: "mock-4",
      name: "Solidbean Coffee Roasters",
      city: "taichung",
      wifi: 4.5,
      seat: 3,
      quiet: 4,
      tasty: 4.5,
      cheap: 3,
      music: 4.5,
      url: "https://www.facebook.com/solidbean",
      address: "台中市西區精誠三街28號",
      latitude: "24.155",
      longitude: "120.657",
      mrt: ""
    },
    {
      id: "mock-5",
      name: "Fleet Street",
      city: "taichung",
      wifi: 5,
      seat: 5,
      quiet: 3,
      tasty: 4,
      cheap: 4,
      music: 4,
      url: "https://www.facebook.com/fleetstreetcoffee",
      address: "台中市中區民族路24號",
      latitude: "24.137",
      longitude: "120.683",
      mrt: "台中車站"
    },
    {
      id: "mock-6",
      name: "Pluto Espressoria",
      city: "taichung",
      wifi: 5,
      seat: 4,
      quiet: 4,
      tasty: 4.5,
      cheap: 3,
      music: 4.5,
      url: "https://www.facebook.com/PlutoEspressoria",
      address: "台中市南屯區大敦十一街396號",
      latitude: "24.150",
      longitude: "120.639",
      mrt: "文心森林公園站"
    }
  ];
}