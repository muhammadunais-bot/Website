
import React from 'react';
import { Article } from '../types';
import { Clock, User } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  return (
    <div 
      className="group cursor-pointer bg-white border border-stone-200 overflow-hidden hover:shadow-lg transition-all duration-300"
      onClick={() => onClick(article)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-stone-900/80 text-white text-[10px] uppercase tracking-widest px-2 py-1 backdrop-blur-sm">
          {article.category}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold serif-title text-stone-900 mb-2 leading-tight group-hover:text-stone-700 transition-colors">
          {article.title}
        </h3>
        <p className="text-stone-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-stone-100 text-stone-400 text-xs">
          <div className="flex items-center">
            <User className="h-3 w-3 mr-1" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            <span>{article.readTime} read</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
