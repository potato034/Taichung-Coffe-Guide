import React from 'react';
import { BlogArticle } from '../types';

interface BlogCardProps {
  article: BlogArticle;
}

export const BlogCard: React.FC<BlogCardProps> = ({ article }) => {
  return (
    <a 
      href={article.link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-coffee-100 transition-all duration-300 flex flex-col h-full"
    >
      {/* 圖片區塊 */}
      <div className="relative h-44 overflow-hidden">
        <img 
          src={article.image} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://picsum.photos/400/300?coffee=error';
          }}
        />
        {/* 日期標籤 (浮在圖片上) */}
        <div className="absolute top-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-md backdrop-blur-sm">
           {article.date}
        </div>
      </div>
      
      {/* 內容區塊 */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-bold text-coffee-900 mb-2 group-hover:text-amber-700 line-clamp-2 leading-tight">
          {article.title}
        </h3>
        
        <p className="text-coffee-600 text-xs mb-3 line-clamp-2 flex-grow">
          {article.preview}
        </p>
        
        {/* 作者資訊與連結 */}
        <div className="flex items-center gap-2 pt-3 border-t border-coffee-50 mt-auto">
          {article.authorAvatar ? (
             <img src={article.authorAvatar} alt={article.author} className="w-6 h-6 rounded-full bg-coffee-100" />
          ) : (
             <div className="w-6 h-6 rounded-full bg-coffee-200 flex items-center justify-center text-coffee-700 text-[10px] font-bold">
               {article.author.charAt(0)}
             </div>
          )}
          <span className="text-xs font-medium text-coffee-800 truncate max-w-[100px]">{article.author}</span>
          <span className="ml-auto text-amber-600 text-xs font-medium group-hover:translate-x-1 transition-transform flex items-center">
            看全文 <span className="ml-1">→</span>
          </span>
        </div>
      </div>
    </a>
  );
};