
import React, { useState } from 'react';
import { ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';
import { Article, Category } from '../types';
import { Search, Filter } from 'lucide-react';

interface ArchiveProps {
  onArticleClick: (article: Article) => void;
}

const Archive: React.FC<ArchiveProps> = ({ onArticleClick }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: (Category | 'All')[] = ['All', 'Literature', 'Linguistics', 'Discourse', 'Society', 'Stylistics'];

  const filteredArticles = ARTICLES.filter(article => {
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold serif-title text-stone-900 mb-6">Research Archive</h1>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all border ${
                  activeCategory === cat 
                    ? 'bg-stone-900 text-white border-stone-900' 
                    : 'bg-white text-stone-500 border-stone-200 hover:border-stone-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search essays..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-400 w-full md:w-64"
            />
          </div>
        </div>
      </header>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map(article => (
            <ArticleCard key={article.id} article={article} onClick={onArticleClick} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed border-stone-100 rounded-lg">
          <Filter className="h-12 w-12 text-stone-200 mx-auto mb-4" />
          <p className="text-stone-400 italic">No research papers found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Archive;
