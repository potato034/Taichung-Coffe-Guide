import React, { useEffect, useRef } from 'react';
import { NewsItem } from '../types';

interface NewsListProps {
  news: NewsItem[];
}

// 宣告全域變數，因為我們是透過 CDN 引入 jQuery 和 DataTables
declare global {
  interface Window {
    $: any;
    jQuery: any;
  }
}

export const NewsList: React.FC<NewsListProps> = ({ news }) => {
  const tableRef = useRef<HTMLTableElement>(null);
  const dataTableRef = useRef<any>(null);

  useEffect(() => {
    // 確保 jQuery 和 DataTables 已經載入
    if (!window.$ || !window.$.fn.DataTable) return;

    // 如果表格已經存在，先銷毀它以免重複初始化
    if (dataTableRef.current) {
      dataTableRef.current.destroy();
    }

    // 將資料轉換成 DataTables 喜歡的陣列格式
    // 欄位順序：日期, 標籤, 標題, 內容
    const tableData = news.map(item => [
      item.date,
      `<span class="px-2 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs whitespace-nowrap">${item.tag || '公告'}</span>`,
      item.title,
      item.content
    ]);

    // 初始化 DataTable
    dataTableRef.current = window.$(tableRef.current).DataTable({
      data: tableData,
      columns: [
        { title: "日期", width: "12%" },
        { title: "分類", width: "10%" },
        { title: "標題", width: "25%", className: "font-bold text-coffee-900" },
        { title: "內容" }
      ],
      language: {
        // 使用繁體中文介面
        url: "//cdn.datatables.net/plug-ins/1.13.7/i18n/zh-HANT.json"
      },
      destroy: true, // 允許重新初始化
      responsive: true,
      autoWidth: false,
      order: [[0, "desc"]], // 預設依第一欄(日期)降序排列
      createdRow: function(row: HTMLElement) {
        // 加入 Tailwind hover 效果
        window.$(row).addClass('hover:bg-amber-50 transition-colors cursor-default');
      }
    });

    // 組件卸載時清除 DataTable
    return () => {
      if (dataTableRef.current) {
        dataTableRef.current.destroy();
      }
    };
  }, [news]);

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-coffee-100 mb-10">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-2xl">📢</span>
        <h2 className="text-xl font-bold text-coffee-900">最新消息</h2>
      </div>
      <p className="text-sm text-coffee-500 mb-6">掌握最新活動與新豆上架資訊</p>
      
      <div className="overflow-hidden">
        <table ref={tableRef} className="display w-full text-left text-sm text-coffee-700" style={{ width: '100%' }}>
          {/* DataTables 會自動填充 thead 和 tbody */}
        </table>
      </div>
    </div>
  );
};