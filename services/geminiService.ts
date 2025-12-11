
import { GoogleGenAI } from "@google/genai";
import { CoffeeShop } from "../types";

// 初始化 Gemini 客戶端
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * 請求 Gemini 為這家咖啡廳生成一段簡短的推薦語 (用於 AI 導覽區塊)
 */
export const getAiRecommendation = async (shop: CoffeeShop): Promise<string> => {
  try {
    const prompt = `
      請扮演一位台中在地的咖啡老饕。
      請針對這家名為「${shop.name}」的咖啡廳，位於台中${shop.district}，
      寫一段約 50 字的短評，強調它的特色或適合的情境。
      這家店的簡介是：${shop.description}。
      語氣要輕鬆、文青一點。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "AI 正在品嚐咖啡中...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 暫時無法提供評論，但這絕對是一間值得一試的好店！";
  }
};

/**
 * 請求 Gemini 根據地區推薦行程
 */
export const getDistrictGuide = async (district: string): Promise<string> => {
  try {
    const prompt = `
      我現在在台中市${district}喝咖啡。
      請推薦我 3 個在喝完咖啡後，步行或短程車程可以去的周邊景點。
      請列點說明，並保持簡潔。
    `;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "無法取得週邊資訊。";
  } catch (error) {
    return "無法連線至 AI 導遊。";
  }
}
